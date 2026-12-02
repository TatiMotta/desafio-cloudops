# frontend-react

Interface web de lista de tarefas feita com React e Vite. Consome a API de tarefas de qualquer backend
do desafio (`backend-node` ou `backend-java`).

## Configuração

A URL da API vem da variável `VITE_API_URL`, lida **na hora do build**. Mudar a URL exige um novo build.
Se não for definida, o padrão é `http://localhost:3000`.

```bash
cp .env.example .env    # ajuste VITE_API_URL se necessário
```

## Rodar localmente

Requisito: Node 18 ou superior, e um backend rodando (veja o README do `backend-node`).

```bash
npm install
npm run dev        # http://localhost:5173
```

## Testes

```bash
npm test
```

## Build para produção

```bash
VITE_API_URL=https://minha-api.exemplo.com npm run build
```

Gera arquivos estáticos em `dist/`, que podem ser servidos por qualquer servidor web (`npm run preview` serve para um teste rápido).
