import * as contatosModel from "../models/contatos.model.js";

function criarErro(status, mensagem) {
  const erro = new Error(mensagem);
  erro.status = status;
  return erro;
}
export async function listar(nome) {
  const contatos = await contatosModel.findAll();

  if (!nome) {
    return contatos;
  }

  const termo = String(nome).trim().toLowerCase();
  return contatos.filter((contato) =>
    contato.nome.toLowerCase().includes(termo)
  );
}

export async function buscarPorId(id) {
  if (!Number.isInteger(id)) {
    throw criarErro(400, "ID inválido");
  }

  const contato = await contatosModel.findById(id);

  if (!contato) {
    throw criarErro(404, "Contato não encontrado");
  }

  return contato;
}
export async function cadastrar(dados) {
  const contatos = await contatosModel.findAll();

  let novoId = 1;
  if (contatos.length > 0) {
    const ids = contatos.map((contato) => contato.id);
    novoId = Math.max(...ids) + 1;
  }

  const novoContato = { id: novoId, ...dados };
  return await contatosModel.create(novoContato);
}

export async function atualizar(id, dados) {
  if (!Number.isInteger(id)) {
    throw criarErro(400, "ID inválido");
  }

  const atualizado = await contatosModel.update(id, dados);

  if (!atualizado) {
    throw criarErro(404, "Contato não encontrado");
  }

  return atualizado;
}

export async function excluir(id) {
  if (!Number.isInteger(id)) {
    throw criarErro(400, "ID inválido");
  }

  const removido = await contatosModel.remove(id);

  if (!removido) {
    throw criarErro(404, "Contato não encontrado");
  }
}