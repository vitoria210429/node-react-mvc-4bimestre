import express from "express";
import cors from "cors";
import "dotenv/config";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./src/config/swagger.js";
import filmesRoutes from "./src/routes/filmesRoutes.js";
import usuariosRoutes from "./src/routes/usuariosRoutes.js";
import prisma from "./src/config/prisma.js";

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors({
  origin: ["http://localhost:5173", "http://127.0.0.1:5173", "http://127.0.0.1:5174"]
}));

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/", (req, res) => {
  res.json({
    mensagem: "Servidor Express funcionando!",
    disciplina: "Desenvolvimento de Websites",
    bimestre: "4º bimestre",
    tema: "Catálogo de Filmes"
  });
});

app.use("/usuarios", usuariosRoutes);
app.use("/filmes", filmesRoutes);

try {
  await prisma.$connect();

  console.log("Banco de dados conectado!");
  app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
  });
} catch (error) {
  console.error("Erro ao conectar ao banco de dados:", error.message);

  await prisma.$disconnect();

  process.exitCode = 1;
}
