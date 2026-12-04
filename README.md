# Pontual

Marketplace local para serviços, pedidos pontuais, vagas e cursos. A aplicação usa Next.js (React + servidor Node.js), PostgreSQL e Docker.

## Primeiro recorte do produto

- Página institucional e busca por cidade;
- Base para anúncios de serviços, vagas, cursos e pedidos;
- Endpoint `GET /api/listings?city=<slug>&kind=<tipo>`;
- Perfis com verificação e reputação preparados no banco.

Autenticação, pagamentos, avaliações reais, cupons e painel administrativo ficam para a próxima etapa. Isso evita colocar dados sensíveis ou intermediação financeira no ar antes das regras de negócio estarem fechadas.

## Desenvolvimento

1. Copie `.env.example` para `.env` e ajuste os valores.
2. Defina `DATABASE_URL` somente no ambiente local, se for executar fora do Docker.
3. Execute `npm install`, `npm run migrate` e `npm run dev`.

## VPS compartilhada com o Organiza-contas

O `compose.yml` sobe o Pontual na porta local `3012` e um PostgreSQL **privado no mesmo projeto Docker**. O banco não publica portas e usa o volume nomeado `pontual_postgres_data`; ele não compartilha credenciais, tabelas ou volume com o Organiza-contas. O banco mantém suas capabilities padrão para o entrypoint inicializar permissões do volume; o container da aplicação continua com capabilities removidas.

Na VPS:

```bash
cp .env.example .env
# preencha DATABASE_URL e NEXT_PUBLIC_APP_URL
docker compose up -d --build
docker compose run --rm app npm run migrate
curl --fail http://127.0.0.1:3012/api/health
```

Depois, configure o proxy reverso já utilizado na VPS para encaminhar o domínio ou subdomínio do Pontual para `http://127.0.0.1:3012` e habilite HTTPS nele. O nome do domínio e o proxy existente precisam ser confirmados antes desse passo.

## Verificação

```bash
npm run typecheck
npm run build
```

## Rollback

O rollback de código pode ser feito voltando a imagem anterior e executando `docker compose up -d --no-deps app`. As migrations são somente aditivas nesta primeira versão; não apague o volume do PostgreSQL para reverter. Antes de qualquer migration destrutiva futura, faça um dump do banco e teste a restauração em um volume separado.

## Deploy automático

Na VPS Linux, siga [o guia de instalação do serviço systemd](docs/deploy-vps.md). O timer consulta a main a cada minuto, preserva o volume do banco e atualiza somente o app Pontual após build bem-sucedido.
