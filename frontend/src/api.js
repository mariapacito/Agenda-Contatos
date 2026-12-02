const BASE_URL = "http://localhost:3000/api/v1";

const MENSAGENS_STATUS = {
  400: "Dados inválidos. Confira os campos.",
  404: "Item não encontrado.",
  500: "Erro no servidor. Tente novamente mais tarde.",
};

async function requisicao(caminho, opcoes = {}) {
  let resposta;

  try {
    resposta = await fetch(`${BASE_URL}${caminho}`, opcoes);
  } catch (erro) {
    if (erro.name === "AbortError") {
      throw erro;
    }
    throw new Error("Não foi possível conectar à API. O backend está rodando?");
  }


  if (resposta.status === 204) {
    return null;
  }

  let corpo = null;
  try {
    corpo = await resposta.json();
  } catch (erro) {
    corpo = null; 
  }

  if (!resposta.ok) {
    let mensagem =
      MENSAGENS_STATUS[resposta.status] || corpo?.message || `Erro ${resposta.status}`;

    if (resposta.status === 400 && corpo?.message) {
      mensagem = corpo.message;
      if (corpo.details?.length > 0) {
        mensagem += ": " + corpo.details.map((d) => d.mensagem).join("; ");
      }
    }

    throw new Error(mensagem);
  }

  return corpo;
}

export async function apiObter(caminho, signal) {
  return await requisicao(caminho, { signal });
}

export async function apiPost(caminho, dados) {
  return await requisicao(caminho, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });
}


export async function apiPut(caminho, dados) {
  return await requisicao(caminho, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });
}

export async function apiExcluir(caminho) {
  return await requisicao(caminho, { method: "DELETE" });
}