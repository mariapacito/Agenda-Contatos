import { prisma } from "../db.js";

export async function findAll({ nome, categoria, sort, order, page, limit }) {
  const where = { deletedAt: null };

  if (nome) {
    where.nome = { contains: nome, mode: "insensitive" };
  }
  if (categoria) {
    where.categoria = categoria;
  }

  const [itens, total] = await Promise.all([
    prisma.contato.findMany({
      where,
      orderBy: { [sort]: order },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.contato.count({ where }),
  ]);

  return { itens, total };
}

export async function findById(id) {
  return await prisma.contato.findFirst({ where: { id, deletedAt: null } });
}

export async function create(data) {
  return await prisma.contato.create({ data });
}

export async function update(id, data) {
  return await prisma.contato.update({ where: { id }, data });
}

export async function remove(id) {
  await prisma.contato.update({ where: { id }, data: { deletedAt: new Date() } });
}