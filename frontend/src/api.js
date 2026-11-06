const API_URL = "http://localhost:3000/api/contatos";

async function requisicao(url, opcoes) {
  let response;

  try {
    response = await fetch(url, opcoes);
  } catch (erro) {
    throw new Error("Não foi possível conectar à API. O backend está rodando?");
  }

  if (response.status === 204) {
    return null;
  }

  const dados = await response.json();

  if (!response.ok) {
    let mensagem = dados.erro || "Erro na requisição";

    if (dados.detalhes) {
      const lista = dados.detalhes.map((d) => d.mensagem).join(", ");
      mensagem = `${mensagem}: ${lista}`;
    }

    throw new Error(mensagem);
  }

  return dados;
}

export async function listarContatos() {
  return await requisicao(API_URL);
}

export async function buscarContato(id) {
  return await requisicao(`${API_URL}/${id}`);
}

export async function pesquisarContatos(nome) {
  return await requisicao(`${API_URL}?nome=${encodeURIComponent(nome)}`);
}

export async function criarContato(dados) {
  return await requisicao(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });
}

export async function atualizarContato(id, dados) {
  return await requisicao(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });
}

export async function excluirContato(id) {
  return await requisicao(`${API_URL}/${id}`, {
    method: "DELETE",
  });
}