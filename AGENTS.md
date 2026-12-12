# clone-tabnews-ia

Clone do [TabNews](https://www.tabnews.com.br), implementado seguindo o [curso.dev](https://curso.dev) com a ajuda de agentes de IA.

## Stack

- Next.js (App Router)
- React

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm start`: executa o build de produção
- `npm run lint`: executa o ESLint (`eslint.config.mjs`)
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica a formatação sem alterar arquivos
- `npm run services:up`: sobe o PostgreSQL 19.0 local no Docker (`infra/compose.yaml`, credenciais em `.env.development`) e espera ele ficar pronto
- `npm run services:stop`: para o container do banco
- `npm run services:down`: remove o container do banco
- `npm test`: sobe o banco, faz o build de produção, sobe o servidor em uma porta livre aleatória, roda os testes do Vitest (`tests/`) e desliga o servidor

## Regras

- Toda rota precisa de um teste E2E que acessa o servidor e o banco de verdade, sem mocks: o teste faz `fetch` na URL do servidor (`inject("urlBase")`) e confere a resposta. Os testes das rotas ficam em `tests/`, espelhando o caminho da rota (ex.: `app/api/v1/status/route.js` → `tests/api/v1/status/get.test.js`, um arquivo por método HTTP).
