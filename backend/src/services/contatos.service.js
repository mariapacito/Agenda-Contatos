import * as contatosModel from "../models/contatos.model.js";
import { toContatoDTO } from "../dtos/contato.dto.js";
import { AppError } from "../errors/AppError.js";

function validarId(id) {
  if (!/^[a-f0-9]{24}$/i.test(id)) {
    throw new AppError(400, "VALIDATION_ERROR", "ID inválido");
  }
}

export async function listar(query) {
  const { itens, total } = await contatosModel.findAll(query);

  return {
    data: itens.map(toContatoDTO),
    meta: {
      total, 
      page: query.page,
      limit: query.limit,
      totalPages: Math.ceil(total / query.limit),
    },
  };
}

export async function buscarPorId(id) {
  validarId(id);
  const contato = await contatosModel.findById(id);

  if (!contato) {
    throw new AppError(404, "NOT_FOUND", "Contato não encontrado");
  }

  return toContatoDTO(contato);
}

export async function cadastrar(dados) {
  const criado = await contatosModel.create(dados); 
  return toContatoDTO(criado);
}

export async function atualizar(id, dados) {
  await buscarPorId(id); 
  const atualizado = await contatosModel.update(id, dados);
  return toContatoDTO(atualizado);
}

export async function excluir(id) {
  await buscarPorId(id); 
  await contatosModel.remove(id);
}