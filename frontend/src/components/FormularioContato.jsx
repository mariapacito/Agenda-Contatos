import { useState, useEffect } from "react";

const categorias = ["Pessoal", "Profissional", "Família", "Outros"];

const formularioVazio = {
  nome: "",
  telefone: "",
  email: "",
  categoria: "Pessoal",
};

function FormularioContato({ contatoEmEdicao, onSalvar, onCancelar }) {
  const [dados, setDados] = useState(formularioVazio);
  const [errosCampos, setErrosCampos] = useState({});
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    if (contatoEmEdicao) {
      setDados({
        nome: contatoEmEdicao.nome,
        telefone: contatoEmEdicao.telefone,
        email: contatoEmEdicao.email,
        categoria: contatoEmEdicao.categoria,
      });
    } else {
      setDados(formularioVazio);
    }
    setErrosCampos({});
  }, [contatoEmEdicao]);

  function aoMudar(e) {
    setDados({ ...dados, [e.target.name]: e.target.value });
  }

  function validar() {
    const erros = {};

    if (dados.nome.trim().length < 2) {
      erros.nome = "O nome deve ter pelo menos 2 caracteres.";
    }
    if (dados.telefone.trim().length < 8) {
      erros.telefone = "O telefone deve ter pelo menos 8 caracteres.";
    }
    if (!dados.email.includes("@") || !dados.email.includes(".")) {
      erros.email = "Digite um e-mail válido.";
    }

    return erros;
  }

  async function aoEnviar(e) {
    e.preventDefault(); 

    const erros = validar();
    setErrosCampos(erros);

    if (Object.keys(erros).length > 0) {
      return; 
    }

    setSalvando(true);
    const ok = await onSalvar(dados);
    setSalvando(false);

    if (ok && !contatoEmEdicao) {
      setDados(formularioVazio);
    }
  }

  return (
    <form className="formulario" onSubmit={aoEnviar} noValidate>
      <h2>{contatoEmEdicao ? "✏️ Editar contato" : "➕ Novo contato"}</h2>

      <label>
        Nome
        <input
          type="text"
          name="nome"
          value={dados.nome}
          onChange={aoMudar}
          placeholder="Ex.: Ana Silva"
        />
        {errosCampos.nome && <span className="erro-campo">{errosCampos.nome}</span>}
      </label>

      <label>
        Telefone
        <input
          type="text"
          name="telefone"
          value={dados.telefone}
          onChange={aoMudar}
          placeholder="Ex.: (67) 99999-9999"
        />
        {errosCampos.telefone && (
          <span className="erro-campo">{errosCampos.telefone}</span>
        )}
      </label>

      <label>
        E-mail
        <input
          type="email"
          name="email"
          value={dados.email}
          onChange={aoMudar}
          placeholder="Ex.: ana@email.com"
        />
        {errosCampos.email && <span className="erro-campo">{errosCampos.email}</span>}
      </label>

      <label>
        Categoria
        <select name="categoria" value={dados.categoria} onChange={aoMudar}>
          {categorias.map((categoria) => (
            <option key={categoria} value={categoria}>
              {categoria}
            </option>
          ))}
        </select>
      </label>

      <div className="formulario-botoes">
        <button type="submit" className="botao botao-principal" disabled={salvando}>
          {salvando ? "Salvando..." : contatoEmEdicao ? "Salvar alterações" : "Cadastrar"}
        </button>

        {contatoEmEdicao && (
          <button type="button" className="botao botao-secundario" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default FormularioContato;