function Card({ titulo, descricao, imagem }) {
  return (
    <div className="card">
      {imagem && <img src={imagem} alt={titulo} className="card-imagem" />}
      <h2>{titulo}</h2>
      <p>{descricao}</p>
    </div>
  );
}

export default Card;
