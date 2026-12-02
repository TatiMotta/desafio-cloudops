# Desafio DevOps: do código à nuvem

Quatro aplicações prontas. Cabe a você montar a pipeline e decidir onde hospedar.

| App | Stack | Porta padrão | Build | Testes | Execução |
|---|---|---|---|---|---|
| `backend-node` | Node 18+ / Express | 3000 | `npm install` | `npm test` | `npm start` |
| `backend-java` | Java 17 / Spring Boot / Maven | 8080 | `mvn package` | `mvn test` | `java -jar target/backend-java-1.0.0.jar` |
| `frontend-react` | React + Vite | 5173 (dev) | `npm run build` (gera `dist/`) | `npm test` | arquivos estáticos |
| `frontend-vue` | Vue 3 + Vite | 5174 (dev) | `npm run build` (gera `dist/`) | `npm test` | arquivos estáticos |

## Contrato da API (igual nos dois backends)

- `GET /health` retorna `{"status":"UP"}`
- `GET /api/tasks` lista as tarefas
- `POST /api/tasks` cria uma tarefa, corpo `{"title":"..."}`
- `PATCH /api/tasks/{id}` alterna o campo `done`
- `DELETE /api/tasks/{id}` remove a tarefa

Os dados ficam em memória e se perdem ao reiniciar. Qualquer frontend funciona com qualquer backend.

## Configuração

- Backends: variável de ambiente `PORT`.
- Frontends: variável `VITE_API_URL`, lida **na hora do build**. Ver `.env.example`.
  Trocar de ambiente exige um novo build.

## O que entregar

1. Repositório(s) Git com as aplicações.
2. Pipeline de CI/CD que, no mínimo, instala dependências, roda os testes, faz o build e publica.
3. Containerização das aplicações (Dockerfile).
4. Deploy dos 4 apps em ambiente acessível pela internet, com frontend conversando com backend.
5. Documentação: onde hospedou, por quê, e quanto custaria por mês.

## Pontos extras

- Verificação de saúde usando `/health`.
- Ambientes separados (homologação e produção).
- Rollback automatizado.
- Scan de vulnerabilidades na pipeline.
- Infraestrutura como código.
