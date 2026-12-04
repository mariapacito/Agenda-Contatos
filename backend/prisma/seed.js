import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const contatos = [
  { nome: "Ana Silva", telefone: "(67) 99999-9999", email: "ana@email.com", categoria: "Pessoal" },
  { nome: "Carlos Souza", telefone: "(67) 98888-7777", email: "carlos@empresa.com", categoria: "Profissional" },
  { nome: "Mariana Lima", telefone: "(67) 97777-6666", email: "mariana@email.com", categoria: "Família" },
  { nome: "João Pereira", telefone: "(67) 96666-5555", email: "joao@email.com", categoria: "Pessoal" },
  { nome: "Fernanda Alves", telefone: "(67) 95555-4444", email: "fernanda@empresa.com", categoria: "Profissional" },
  { nome: "Pedro Henrique", telefone: "(67) 94444-3333", email: "pedro@email.com", categoria: "Família" },
  { nome: "Juliana Rocha", telefone: "(67) 93333-2222", email: "juliana@email.com", categoria: "Pessoal" },
  { nome: "Ricardo Gomes", telefone: "(67) 92222-1111", email: "ricardo@empresa.com", categoria: "Profissional" },
  { nome: "Beatriz Costa", telefone: "(67) 91111-0000", email: "beatriz@email.com", categoria: "Outros" },
  { nome: "Lucas Martins", telefone: "(67) 99888-1234", email: "lucas@email.com", categoria: "Pessoal" },
  { nome: "Camila Duarte", telefone: "(67) 99777-4321", email: "camila@empresa.com", categoria: "Profissional" },
  { nome: "Tia Helena", telefone: "(67) 99666-5678", email: "helena@email.com", categoria: "Família" },
];

async function main() {
  await prisma.contato.deleteMany();
const resultado = await prisma.contato.createMany({
  data: contatos.map((contato) => ({ ...contato, deletedAt: null })),
});
  console.log(`Seed concluído: ${resultado.count} contatos criados.`);
}

main()
  .catch((erro) => {
    console.error("Erro no seed:", erro);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());