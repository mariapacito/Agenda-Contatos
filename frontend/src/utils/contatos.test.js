import { describe, it, expect } from "vitest";
import { filtrarContatos, validarContato, formatarTelefone } from "./contatos.js";

const lista = [
  { _id: "1", nome: "Ana Silva" },
  { _id: "2", nome: "Carlos Souza" },
  { _id: "3", nome: "Mariana Lima" },
];

describe("filtrarContatos", () => {
  it("filtra pelo nome sem diferenciar maiúsculas e minúsculas", () => {
    const resultado = filtrarContatos(lista, "ANA");
    expect(resultado).toHaveLength(2); 
  });

  it("retorna a lista inteira quando o termo está vazio", () => {
    expect(filtrarContatos(lista, "   ")).toEqual(lista);
  });
});

describe("validarContato", () => {
  it("retorna erros para campos vazios", () => {
    const erros = validarContato({ nome: "", telefone: "", email: "", categoria: "Pessoal" });
    expect(erros.nome).toBeDefined();
    expect(erros.telefone).toBeDefined();
    expect(erros.email).toBeDefined();
  });

  it("retorna objeto vazio quando os dados são válidos", () => {
    const erros = validarContato({
      nome: "Ana Silva",
      telefone: "(67) 99999-9999",
      email: "ana@email.com",
      categoria: "Pessoal",
    });
    expect(erros).toEqual({});
  });
});

describe("formatarTelefone", () => {
  it("formata um telefone de 11 dígitos", () => {
    expect(formatarTelefone("67999999999")).toBe("(67) 99999-9999");
  });

  it("lança erro quando o telefone tem poucos dígitos", () => {
    expect(() => formatarTelefone("123")).toThrow();
  });
});