const classesCategoria = {
  Pessoal: "pessoal",
  Profissional: "profissional",
  Família: "familia",
  Outros: "outros",
};

function ContatoItem({ contato, onEditar, onExcluir }) {
  const inicial = contato.nome.charAt(0).toUpperCase();

  return (
    <li className="card">
      <div className="avatar">{inicial}</div>

      <div className="card-info">
        <h3>{contato.nome}</h3>
        <p>📞 {contato.telefone}</p>
        <p>✉️ {contato.email}</p>
        <span className={`badge badge-${classesCategoria[contato.categoria]}`}>
          {contato.categoria}
        </span>
      </div>

      <div className="card-acoes">
        <button className="botao botao-editar" onClick={() => onEditar(contato)}>
          Editar
        </button>
        <button className="botao botao-excluir" onClick={() => onExcluir(contato)}>
          Excluir
        </button>
      </div>
    </li>
  );
}

export default ContatoItem;