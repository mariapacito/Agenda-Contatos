function Busca({ valor, onMudar }) {
  return (
    <div className="busca">
      <input
        type="search"
        placeholder="🔍 Buscar contato pelo nome..."
        value={valor}
        onChange={(e) => onMudar(e.target.value)}
      />
    </div>
  );
}

export default Busca;