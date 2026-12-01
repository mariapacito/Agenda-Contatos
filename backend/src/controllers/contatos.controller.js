import * as contatosService from "../services/contatos.service.js";

export async function listContatos(req, res, next) {
  try {
    const resultado = await contatosService.listar(req.query);
    res.status(200).json(resultado); 
  } catch (erro) {
    next(erro);
  }
}

export async function getContato(req, res, next) {
  try {
    const contato = await contatosService.buscarPorId(req.params.id);
    res.status(200).json(contato);
  } catch (erro) {
    next(erro);
  }
}

export async function createContato(req, res, next) {
  try {
    const novo = await contatosService.cadastrar(req.body);
    res.status(201).json(novo);
  } catch (erro) {
    next(erro);
  }
}

export async function updateContato(req, res, next) {
  try {
    const atualizado = await contatosService.atualizar(req.params.id, req.body);
    res.status(200).json(atualizado);
  } catch (erro) {
    next(erro);
  }
}

export async function deleteContato(req, res, next) {
  try {
    await contatosService.excluir(req.params.id);
    res.status(204).send();
  } catch (erro) {
    next(erro);
  }
}