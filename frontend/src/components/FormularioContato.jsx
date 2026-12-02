import { useState, useEffect } from "react";
import { CATEGORIAS, validarContato, formatarTelefone } from "../utils/contatos.js";

const formularioVazio = {
  nome: "",
  telefone: "",
  email: "",
  categoria: "Pessoal",
};

function FormularioContato({ contatoEmEdicao, onSalvar, onCancelar, salvando }) {
  const [dados, setDados] = useState(formularioVazio);
  const [errosCampos, setErrosCampos] = useState({});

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

  async function aoEnviar(e) {
    e.preventDefault();

    const erros = validarContato(dados);
    setErrosCampos(erros);

    if (Object.keys(erros).length > 0) {
      return;
    }

    const payload = {
      nome: dados.nome.trim(),
      telefone: formatarTelefone(dados.telefone),
      email: dados.email.trim(),
      categoria: dados.categoria,
    };

    const ok = await onSalvar(payload);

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
          {CATEGORIAS.map((categoria) => (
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