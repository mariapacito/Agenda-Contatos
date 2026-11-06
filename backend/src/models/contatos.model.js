import { lerDados, salvarDados } from "../db.js";

export async function findAll() {
  return await lerDados();
}
export async function findById(id) {
  const contatos = await lerDados();
  return contatos.find((contato) => contato.id === id);
}

export async function create(data) {
  const contatos = await lerDados();
  contatos.push(data);
  await salvarDados(contatos);
  return data;
}
export async function update(id, data) {
  const contatos = await lerDados();
  const posicao = contatos.findIndex((contato) => contato.id === id);

  if (posicao === -1) {
    return null;
  }

  contatos[posicao] = { ...data, id };
  await salvarDados(contatos);
  return contatos[posicao];
}

export async function remove(id) {
  const contatos = await lerDados();
  const restantes = contatos.filter((contato) => contato.id !== id);

  if (restantes.length === contatos.length) {
    return false; 
  }

  await salvarDados(restantes);
  return true;
}