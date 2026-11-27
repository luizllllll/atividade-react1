import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Card from './components/Card/Card';
import Lista from './components/Lista/Lista';

const URL_IMAGEM = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork';

function App() {
  // Dados dos cards: cada objeto vira um <Card> recebendo as informações via props
  const iniciais = [
    {
      id: 1,
      titulo: 'Bulbasaur',
      descricao: 'Tipo Planta/Veneno. Carrega uma semente nas costas que cresce junto com ele.',
      imagem: `${URL_IMAGEM}/1.png`,
    },
    {
      id: 4,
      titulo: 'Charmander',
      descricao: 'Tipo Fogo. A chama na ponta da cauda mostra a força e o humor dele.',
      imagem: `${URL_IMAGEM}/4.png`,
    },
    {
      id: 7,
      titulo: 'Squirtle',
      descricao: 'Tipo Água. Se protege dentro do casco e ataca com jatos de água.',
      imagem: `${URL_IMAGEM}/7.png`,
    },
  ];

  const minhaEquipe = ['Pikachu', 'Charizard', 'Gengar', 'Lapras', 'Snorlax', 'Dragonite'];

  return (
    <>
      <Header titulo="Minha Pokédex" />

      <main className="conteudo">
        <section>
          <h2 className="secao-titulo">Pokémon iniciais</h2>
          <div className="cards">
            {iniciais.map((pokemon) => (
              <Card
                key={pokemon.id}
                titulo={pokemon.titulo}
                descricao={pokemon.descricao}
                imagem={pokemon.imagem}
              />
            ))}
          </div>
        </section>

        <section>
          <h2 className="secao-titulo">Minha equipe</h2>
          <Lista itens={minhaEquipe} />
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
