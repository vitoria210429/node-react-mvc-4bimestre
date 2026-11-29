# Catálogo de Filmes

Projeto desenvolvido para a AV1 e AV2 do 4º bimestre. Utiliza Node.js, Express, Prisma, MySQL, JWT, React e Vite.

## Backend

O backend depende de um servidor MySQL/MariaDB em execução e de um banco de dados já criado. Configure as credenciais reais em `backend/.env`; o arquivo `.env.example` contém apenas valores de exemplo.

```powershell
cd backend
Copy-Item .env.example .env
# Edite .env e configure DATABASE_URL e TOKEN_SECRETO
npm install
npx prisma generate
npx prisma migrate deploy
npm run dev
```

O banco indicado em `DATABASE_URL` precisa existir antes de executar as migrações. A API só começa a escutar depois de conectar ao banco. API: `http://localhost:3000`; teste a listagem em `http://localhost:3000/filmes`. Documentação Swagger: `http://localhost:3000/api-docs`.

## Frontend

```powershell
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:5173`. Por padrão, o frontend chama `http://localhost:3000`; para usar outro endereço, defina `VITE_API_URL` no ambiente do Vite.

## Endpoints principais

- `POST /usuarios/cadastrar`
- `POST /usuarios/login`
- `GET /filmes`
- `GET /filmes/:id`
- `POST /filmes` - protegida
- `PUT /filmes/:id` - protegida
- `DELETE /filmes/:id` - protegida

Envie o token JWT no header `Authorization: Bearer <token>`.
