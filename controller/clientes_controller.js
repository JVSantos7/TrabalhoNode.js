import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function criarCliente({ nome, email, telefone }) {
  return await prisma.cliente.create({
    data: { nome, email, telefone },
  });
}

export async function listarClientes() {
  return await prisma.cliente.findMany();
}
