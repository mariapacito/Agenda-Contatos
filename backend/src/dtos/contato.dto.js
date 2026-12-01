export function toContatoDTO(contato) {
  return {
    _id: contato.id, 
    nome: contato.nome,
    telefone: contato.telefone,
    email: contato.email,
    categoria: contato.categoria,
  };
}