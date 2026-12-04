import { prisma } from "../db.js";

const ativo = {
  OR: [{ deletedAt: null }, { deletedAt: { isSet: false } }],
};

export async function findAll({ nome, categoria, sort, order, page, limit }) {
  const filtros = [ativo];

  if (nome) {
    filtros.push({ nome: { contains: nome, mode: "insensitive" } });
  }
  if (categoria) {
    filtros.push({ categoria });
  }

  const where = { AND: filtros };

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
  return await prisma.contato.findFirst({ where: { AND: [{ id }, ativo] } });
}

export async function create(data) {
  return await prisma.contato.create({ data: { ...data, deletedAt: null } });
}

export async function update(id, data) {
  return await prisma.contato.update({ where: { id }, data });
}

export async function remove(id) {
  await prisma.contato.update({ where: { id }, data: { deletedAt: new Date() } });
}