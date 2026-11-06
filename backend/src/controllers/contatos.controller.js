import * as contatosService from "../services/contatos.service.js";

export async function listContatos(req, res, next) {
  try {
    const contatos = await contatosService.listar(req.query.nome);
    res.status(200).json(contatos);
  } catch (erro) {
    next(erro);
  }
}

export async function getContato(req, res, next) {
  try {
    const id = Number(req.params.id); 
    const contato = await contatosService.buscarPorId(id);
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
    const id = Number(req.params.id);
    const atualizado = await contatosService.atualizar(id, req.body);
    res.status(200).json(atualizado);
  } catch (erro) {
    next(erro);
  }
}

export async function deleteContato(req, res, next) {
  try {
    const id = Number(req.params.id);
    await contatosService.excluir(id);
    res.status(204).send(); 
  } catch (erro) {
    next(erro);
  }
}