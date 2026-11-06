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