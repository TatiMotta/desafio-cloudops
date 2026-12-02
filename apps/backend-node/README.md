# backend-node

API REST de tarefas em Node.js (Express). Os dados ficam em memória e se perdem ao reiniciar.

## Endpoints

- `GET /health` retorna `{"status":"UP"}`
- `GET /api/tasks` lista as tarefas
- `POST /api/tasks` cria uma tarefa, corpo `{"title":"..."}`
- `PATCH /api/tasks/{id}` alterna o campo `done`
- `DELETE /api/tasks/{id}` remove a tarefa

## Rodar localmente

Requisito: Node 18 ou superior.

```bash
npm install
npm start          # http://localhost:3000
```

Para usar outra porta: `PORT=4000 npm start`.

## Testes

```bash
npm test
```

## Exemplo

```bash
curl localhost:3000/health
curl -X POST localhost:3000/api/tasks -H 'Content-Type: application/json' -d '{"title":"estudar"}'
curl localhost:3000/api/tasks
```
