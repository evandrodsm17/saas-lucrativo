#!/usr/bin/env bash
set -Eeuo pipefail

# Run as the VPS account that owns this clone and can access Docker.
cd -- "${1:?Informe o diretório do clone Pontual}"
test -f .env
test -f compose.yml
gitdir=$(git rev-parse --absolute-git-dir)
exec 9>"$gitdir/pontual-deploy.lock"
flock -n 9 || exit 0
if [[ $(git branch --show-current) != main ]] || [[ -n $(git status --porcelain --untracked-files=no) ]]; then
  echo "Deploy cancelado: mantenha main sem alterações locais." >&2
  exit 1
fi
git fetch --no-tags origin main
target=$(git rev-parse FETCH_HEAD)
deployed="$gitdir/pontual-deployed-sha"
if [[ -f "$deployed" ]] && [[ $(cat "$deployed") == "$target" ]] && [[ $(git rev-parse HEAD) == "$target" ]]; then
  exit 0
fi
git merge --ff-only "$target"
[[ $(git rev-parse HEAD) == "$target" ]] || { echo "Main local divergiu; deploy cancelado." >&2; exit 1; }

export APP_IMAGE_TAG="git-$target"
dc=(docker compose --project-name pontual)
"${dc[@]}" config --quiet
old_container=$("${dc[@]}" ps -q app)
old_image=""
if [[ -n "$old_container" ]]; then
  old_image=$(docker inspect --format '{{.Config.Image}}' "$old_container")
fi
echo "Pontual: construindo $APP_IMAGE_TAG"
"${dc[@]}" build app
# Never remove/recreate the existing database or its volume.
"${dc[@]}" up -d --no-recreate --wait --wait-timeout 120 db

if "${dc[@]}" up -d --no-deps --no-build --wait --wait-timeout 150 app &&
   curl --fail --silent --show-error --max-time 10 http://127.0.0.1:3012/api/health >/dev/null; then
  printf '%s\n' "$target" > "$deployed.tmp"
  mv -- "$deployed.tmp" "$deployed"
  echo "Pontual: deploy saudável $target"
else
  echo "Pontual: falha de saúde; tentando restaurar a imagem anterior." >&2
  "${dc[@]}" logs --tail 40 app >&2 || true
  if [[ "$old_image" == pontual:* ]] && [[ "$old_image" != "pontual:$APP_IMAGE_TAG" ]] && docker image inspect "$old_image" >/dev/null 2>&1; then
    export APP_IMAGE_TAG="${old_image#pontual:}"
    "${dc[@]}" up -d --no-deps --no-build --wait --wait-timeout 150 app || echo "Rollback falhou; intervenção necessária." >&2
  else
    echo "Sem imagem anterior distinta para rollback." >&2
  fi
  exit 1
fi
