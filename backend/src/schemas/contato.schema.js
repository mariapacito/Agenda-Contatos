import { z } from "zod";

const categorias = ["Pessoal", "Profissional", "Família", "Outros"];

const contatoSchema = z.object({
  nome: z
    .string({ message: "O nome é obrigatório" })
    .trim()
    .min(2, "O nome deve ter pelo menos 2 caracteres"),

  telefone: z
    .string({ message: "O telefone é obrigatório" })
    .trim()
    .min(8, "O telefone deve ter pelo menos 8 caracteres"),

  email: z
    .string({ message: "O e-mail é obrigatório" })
    .trim()
    .email("E-mail inválido"),

  categoria: z.enum(categorias, {
    message: "Categoria deve ser: Pessoal, Profissional, Família ou Outros",
  }),
});

export const criarContatoSchema = contatoSchema; 
export const atualizarContatoSchema = contatoSchema; 


export const listarContatosQuerySchema = z.object({
  page: z.coerce
    .number({ message: "page deve ser um número" })
    .int("page deve ser inteiro")
    .min(1, "page deve ser no mínimo 1")
    .default(1),
  limit: z.coerce
    .number({ message: "limit deve ser um número" })
    .int("limit deve ser inteiro")
    .min(1, "limit deve ser no mínimo 1")
    .max(100, "limit deve ser no máximo 100")
    .default(10),
  nome: z.string().trim().optional(),
  categoria: z.enum(categorias, { message: "Categoria inválida" }).optional(),
  sort: z
    .enum(["nome", "categoria", "createdAt"], {
      message: "sort deve ser nome, categoria ou createdAt",
    })
    .default("nome"),
  order: z
    .enum(["asc", "desc"], { message: "order deve ser asc ou desc" })
    .default("asc"),
});