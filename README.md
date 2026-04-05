# Serviço 1 - Tarefas (Express + TypeScript + Prisma + Postgres)

## Regras atendidas

- Criar tarefa vinculada ao usuário (via `usuarioId` do JWT)
- Listar apenas tarefas do usuário logado
- Marcar tarefa como concluída
- Relacionamento Usuário → Tarefas (1:N)
- Persistência via ORM (Prisma)
- Rotas protegidas (JWT `Authorization: Bearer <token>`)

## Estrutura (modelo)

Usuário:

```json
{ "id": 1, "nome": "string", "email": "string", "senha": "string" }
```

Tarefa:

```json
{ "id": 1, "titulo": "string", "concluida": false, "usuarioId": 1 }
```

## Quick start

1) Instalar dependências

```bash
cd servico_1_tarefas
npm install
```

2) Configurar variáveis de ambiente

Crie `.env` baseado em `.env.example` e ajuste `JWT_SECRET` e `DATABASE_URL`.

3) Subir Postgres (Docker)

```bash
npm run db:up
```

4) Criar tabelas (Prisma)

```bash
npm run prisma:generate
npm run prisma:migrate
```

5) Rodar API

```bash
npm run dev
```

URL padrão: `http://localhost:3001`

## Rotas

### Auth
- `POST /auth/register` `{ nome, email, senha }`
- `POST /auth/login` `{ email, senha }` → `{ token }`

### Tarefas (autenticado)
- `POST /tarefas` `{ titulo }`
- `GET /tarefas` (somente do usuário autenticado)
- `PATCH /tarefas/:id/concluir`

## Exemplo (cURL)

Login:

```bash
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"nome\":\"User\",\"email\":\"user@user.com\",\"senha\":\"user1234\"}"
```

```bash
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"user@user.com\",\"senha\":\"user1234\"}"
```

Criar tarefa:

```bash
curl -X POST http://localhost:3001/tarefas \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <JWT>" \
  -d "{\"titulo\":\"Comprar leite\"}"
```
