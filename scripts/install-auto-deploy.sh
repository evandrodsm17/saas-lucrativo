#!/usr/bin/env bash
set -Eeuo pipefail
cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.."
repo=$(pwd -P)
account=$(id -un)
[[ "$repo" =~ ^/[a-zA-Z0-9_./-]+$ ]] || { echo "Use um caminho sem espaços ou caracteres especiais." >&2; exit 1; }
[[ "$account" =~ ^[a-zA-Z0-9_.-]+$ ]] || exit 1
test -f .env || { echo "Configure o .env da VPS antes de instalar." >&2; exit 1; }
[[ $(git branch --show-current) == main ]] || { echo "Use a branch main." >&2; exit 1; }
origin=$(git remote get-url origin)
case "$origin" in
  https://github.com/evandrodsm17/saas-lucrativo|https://github.com/evandrodsm17/saas-lucrativo.git|git@github.com:evandrodsm17/saas-lucrativo.git|ssh://git@github.com/evandrodsm17/saas-lucrativo.git) ;;
  *) echo "Clone não corresponde ao repositório Pontual." >&2; exit 1 ;;
esac
for cmd in git docker flock curl systemctl; do command -v "$cmd" >/dev/null; done
docker info >/dev/null
docker compose version
docker compose --project-name pontual config --quiet
admin=()
if [[ $(id -u) != 0 ]]; then admin=(sudo); fi

# The service executes an installed copy, not a script modified by git pull.
"${admin[@]}" install -d -m 0755 /usr/local/libexec
"${admin[@]}" install -m 0755 scripts/deploy-vps.sh /usr/local/libexec/pontual-deploy
"${admin[@]}" tee /etc/systemd/system/pontual-deploy.service >/dev/null <<EOF
[Unit]
Description=Pontual - atualização automática da main
Wants=network-online.target
After=network-online.target docker.service

[Service]
Type=oneshot
User=$account
WorkingDirectory=$repo
ExecStart=/usr/local/libexec/pontual-deploy $repo
TimeoutStartSec=30min
EOF
"${admin[@]}" tee /etc/systemd/system/pontual-deploy.timer >/dev/null <<'EOF'
[Unit]
Description=Pontual - verificar mudanças no GitHub

[Timer]
OnBootSec=30s
OnUnitInactiveSec=60s
AccuracySec=5s
Unit=pontual-deploy.service

[Install]
WantedBy=timers.target
EOF
"${admin[@]}" systemctl daemon-reload
"${admin[@]}" systemctl enable --now pontual-deploy.timer
"${admin[@]}" systemctl start --no-block pontual-deploy.service
echo "Deploy automático instalado. Logs: sudo journalctl -u pontual-deploy.service -f"
