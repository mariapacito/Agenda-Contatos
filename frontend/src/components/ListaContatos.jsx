import ContatoItem from "./ContatoItem.jsx";

function ListaContatos({ contatos, onEditar, onExcluir, desabilitado }) {
  if (contatos.length === 0) {
    return <p className="aviso">Nenhum contato encontrado. Cadastre o primeiro! 📭</p>;
  }

  return (
    <>
      <p className="contador">
        {contatos.length} {contatos.length === 1 ? "contato" : "contatos"}
      </p>

      <ul className="lista">
        {
          
        }
        {contatos.map((contato) => (
          <ContatoItem
            key={contato._id}
            contato={contato}
            onEditar={onEditar}
            onExcluir={onExcluir}
            desabilitado={desabilitado}
          />
        ))}
      </ul>
    </>
  );
}

export default ListaContatos;