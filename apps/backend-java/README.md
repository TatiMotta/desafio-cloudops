# backend-java

API REST de tarefas em Java 17 com Spring Boot e Maven. Os dados ficam em memória e se perdem ao reiniciar.
Segue o mesmo contrato do `backend-node`.

## Endpoints

- `GET /health` retorna `{"status":"UP"}`
- `GET /api/tasks` lista as tarefas
- `POST /api/tasks` cria uma tarefa, corpo `{"title":"..."}`
- `PATCH /api/tasks/{id}` alterna o campo `done`
- `DELETE /api/tasks/{id}` remove a tarefa

## Rodar localmente

Requisitos: JDK 17 e Maven 3.9 ou superior.

```bash
mvn package
java -jar target/backend-java-1.0.0.jar    # http://localhost:8080
```

Para usar outra porta: `PORT=9090 java -jar target/backend-java-1.0.0.jar`.

Para desenvolver sem gerar o jar: `mvn spring-boot:run`.

## Testes

```bash
mvn test
```

## Exemplo

```bash
curl localhost:8080/health
curl -X POST localhost:8080/api/tasks -H 'Content-Type: application/json' -d '{"title":"estudar"}'
curl localhost:8080/api/tasks
```
