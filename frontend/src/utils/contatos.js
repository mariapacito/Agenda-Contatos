export const CATEGORIAS = ["Pessoal", "Profissional", "Família", "Outros"];

export function filtrarContatos(lista, termo) {
  const busca = termo.trim().toLowerCase();

  if (busca === "") {
    return lista;
  }

  return lista.filter((contato) => contato.nome.toLowerCase().includes(busca));
}

export function validarContato(dados) {
  const erros = {};

  if (dados.nome.trim().length < 2) {
    erros.nome = "O nome deve ter pelo menos 2 caracteres.";
  }

  const digitos = dados.telefone.replace(/\D/g, "");
  if (digitos.length !== 10 && digitos.length !== 11) {
    erros.telefone = "Digite o telefone com DDD (10 ou 11 dígitos).";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email.trim())) {
    erros.email = "Digite um e-mail válido.";
  }

  if (!CATEGORIAS.includes(dados.categoria)) {
    erros.categoria = "Escolha uma categoria.";
  }

  return erros;
}

export function formatarTelefone(valor) {
  const digitos = String(valor).replace(/\D/g, "");

  if (digitos.length === 11) {
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
  }
  if (digitos.length === 10) {
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 6)}-${digitos.slice(6)}`;
  }

  throw new Error("Telefone deve ter 10 ou 11 dígitos (com DDD)");
}