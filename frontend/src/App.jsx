import { useState, useEffect } from "react";
import { apiObter, apiPost, apiPut, apiExcluir } from "./api.js";
import { filtrarContatos } from "./utils/contatos.js";
import FormularioContato from "./components/FormularioContato.jsx";
import ListaContatos from "./components/ListaContatos.jsx";
import Busca from "./components/Busca.jsx";

function App() {
  const [contatos, setContatos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [busca, setBusca] = useState("");
  const [contatoEmEdicao, setContatoEmEdicao] = useState(null);
  const [processando, setProcessando] = useState(false); 

  useEffect(() => {
    const controller = new AbortController();

    async function carregar() {
      try {
        setCarregando(true);
        setErro("");

        const resposta = await apiObter("/contatos?limit=100", controller.signal);
        const itens = resposta.data; 
        setContatos(itens);
      } catch (e) {
        if (e.name === "AbortError") {
          return;
        }
        setErro(e.message);
      } finally {
        if (!controller.signal.aborted) {
          setCarregando(false);
        }
      }
    }

    carregar();

    return () => controller.abort();
  }, []);

  function mostrarSucesso(mensagem) {
    setSucesso(mensagem);
    setTimeout(() => setSucesso(""), 4000);
  }

  async function salvarContato(dados) {
    try {
      setProcessando(true);
      setErro("");

      if (contatoEmEdicao) {
        const atualizado = await apiPut(`/contatos/${contatoEmEdicao._id}`, dados);
        setContatos((atual) =>
          atual.map((c) => (c._id === atualizado._id ? atualizado : c))
        );
        setContatoEmEdicao(null);
        mostrarSucesso("Contato atualizado com sucesso!");
      } else {
        const criado = await apiPost("/contatos", dados);
        setContatos((atual) => [...atual, criado]);
        mostrarSucesso("Contato cadastrado com sucesso!");
      }

      return true;
    } catch (e) {
      setErro(e.message);
      return false;
    } finally {
      setProcessando(false);
    }
  }

  async function excluir(contato) {
    const confirmou = window.confirm(`Deseja excluir o contato "${contato.nome}"?`);
    if (!confirmou) {
      return;
    }

    try {
      setProcessando(true);
      setErro("");

      await apiExcluir(`/contatos/${contato._id}`);
      setContatos((atual) => atual.filter((c) => c._id !== contato._id));

      if (contatoEmEdicao && contatoEmEdicao._id === contato._id) {
        setContatoEmEdicao(null);
      }
      mostrarSucesso("Contato excluído com sucesso!");
    } catch (e) {
      setErro(e.message);
    } finally {
      setProcessando(false);
    }
  }

  function editar(contato) {
    setContatoEmEdicao(contato);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const contatosFiltrados = filtrarContatos(contatos, busca);

  return (
    <div className="app">
      <header className="cabecalho">
        <h1>📒 Agenda de Contatos</h1>
        <p>Organize seus contatos pessoais e profissionais em um só lugar.</p>
      </header>

      {sucesso && <div className="mensagem mensagem-sucesso">✅ {sucesso}</div>}
      {erro && <div className="mensagem mensagem-erro">⚠️ {erro}</div>}

      <main className="conteudo">
        <section className="painel">
          <FormularioContato
            contatoEmEdicao={contatoEmEdicao}
            onSalvar={salvarContato}
            onCancelar={() => setContatoEmEdicao(null)}
            salvando={processando}
          />
        </section>

        <section className="painel">
          <Busca valor={busca} onMudar={setBusca} />

          {carregando ? (
            <p className="aviso">Carregando contatos...</p>
          ) : (
            <ListaContatos
              contatos={contatosFiltrados}
              onEditar={editar}
              onExcluir={excluir}
              desabilitado={processando}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;