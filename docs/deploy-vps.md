# Deploy automático do Pontual (VPS Linux com systemd)

Na pasta do clone **já configurado** do Pontual, como o usuário que possui o clone e acesso ao Docker:

```bash
git switch main
git pull --ff-only origin main
bash scripts/install-auto-deploy.sh
```

O instalador precisa de sudo (ou root), Docker Compose v2 com suporte a --wait, Git, curl e flock. Não modifica .env nem pede segredos do GitHub. O serviço systemd consulta origin/main a cada minuto após a execução anterior, compila uma imagem com a SHA do commit e atualiza somente o app no projeto Compose pontual. A porta 3012 e o proxy existente não mudam. A primeira execução aplica o commit atual mesmo que já esteja no clone. Não executa migrations automaticamente: planeje e faça backup antes de migrations futuras.

```bash
sudo systemctl status pontual-deploy.timer
sudo journalctl -u pontual-deploy.service -n 80 --no-pager
curl --fail http://127.0.0.1:3012/api/health
```

O deploy aguarda o healthcheck do app (inclui acesso ao PostgreSQL), conserva a imagem anterior e tenta rollback se houver falha. Build com erro não substitui o app. Não apaga volumes. Não garante zero downtime. Uma falha é registrada e pode ser tentada novamente pelo timer. Imagens antigas são mantidas: monitore espaço em disco e remova apenas tags do Pontual comprovadamente não utilizadas. Não use prune global na VPS compartilhada. Para pausar: `sudo systemctl disable --now pontual-deploy.timer` (não para o app). Para atualizar o script instalado, execute o instalador novamente após atualizar o clone. Não faça mudanças manuais no clone de produção; use main. Não exponha Docker nem SSH adicionalmente.
