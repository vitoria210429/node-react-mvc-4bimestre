import prisma from "../config/prisma.js";

export function criar(dados) {
  return prisma.filme.create({ data: dados });
}

export function listarTodos() {
  return prisma.filme.findMany({
    orderBy: { id: "desc" }
  });
}

export function buscarPorId(id) {
  return prisma.filme.findUnique({ where: { id } });
}

export function atualizar(id, dados) {
  return prisma.filme.update({
    where: { id },
    data: dados
  });
}

export function excluir(id) {
  return prisma.filme.delete({ where: { id } });
}
