import { useState, useEffect } from "react";
import {
  listarContatos,
  pesquisarContatos,
  criarContato,
  atualizarContato,
  excluirContato,
} from "./api.js";
import FormularioContato from "./components/FormularioContato.jsx";
import ListaContatos from "./components/ListaContatos.jsx";

function App() {

    const [contatos, setContatos] = useState([]); 
  const [carregando, setCarregando] = useState(true); 
  const [erro, setErro] = useState(""); 
  const [sucesso, setSucesso] = useState(""); 
  const [busca, setBusca] = useState(""); 
  const [contatoEmEdicao, setContatoEmEdicao] = useState(null); 

  async function carregarContatos() {
    try {
      setCarregando(true);
      setErro("");

      let dados;
      if (busca.trim() === "") {
        dados = await listarContatos();
      } else {
        dados = await pesquisarContatos(busca.trim());
      }

      setContatos(dados);
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarContatos();
  }, [busca]);

  function mostrarSucesso(mensagem) {
    setSucesso(mensagem);
    setTimeout(() => setSucesso(""), 4000);
  }

  async function salvarContato(dados) {
    try {
      setErro("");

      if (contatoEmEdicao) {
        await atualizarContato(contatoEmEdicao.id, dados);
        mostrarSucesso("Contato atualizado com sucesso!");
        setContatoEmEdicao(null);
      } else {
        await criarContato(dados);
        mostrarSucesso("Contato cadastrado com sucesso!");
      }

      await carregarContatos(); 
      return true;
    } catch (e) {
      setErro(e.message);
      return false;
    }
  }

  async function excluir(contato) {
    const confirmou = window.confirm(`Deseja excluir o contato "${contato.nome}"?`);
    if (!confirmou) {
      return;
    }

    try {
      setErro("");
      await excluirContato(contato.id);

      if (contatoEmEdicao && contatoEmEdicao.id === contato.id) {
        setContatoEmEdicao(null);
      }

      mostrarSucesso("Contato excluído com sucesso!");
      await carregarContatos();
    } catch (e) {
      setErro(e.message);
    }
  }

  function editar(contato) {
    setContatoEmEdicao(contato);
    window.scrollTo({ top: 0, behavior: "smooth" }); 
  }

  return (
    <div className="app">
      <header className="cabecalho">
        <h1>Agenda de Contatos</h1>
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
          />
        </section>

        <section className="painel">
          <div className="busca">
            <input
              type="search"
              placeholder="🔍 Buscar contato pelo nome..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>

          {carregando ? (
            <p className="aviso">Carregando contatos...</p>
          ) : (
            <ListaContatos
              contatos={contatos}
              onEditar={editar}
              onExcluir={excluir}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;