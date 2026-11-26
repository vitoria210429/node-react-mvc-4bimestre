# Catálogo de Filmes

Projeto desenvolvido para a AV1 e AV2 do 4º bimestre. Utiliza Node.js, Express, Prisma, MySQL, JWT, React e Vite.

## Backend

```powershell
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate deploy
npm run dev
```

Configure `DATABASE_URL` e `TOKEN_SECRETO` no arquivo `.env`. API: `http://localhost:3000`. Documentação Swagger: `http://localhost:3000/api-docs`.

## Frontend

```powershell
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:5173`.

## Endpoints principais

- `POST /usuarios/cadastrar`
- `POST /usuarios/login`
- `GET /filmes`
- `GET /filmes/:id`
- `POST /filmes` - protegida
- `PUT /filmes/:id` - protegida
- `DELETE /filmes/:id` - protegida

Envie o token JWT no header `Authorization: Bearer <token>`.
