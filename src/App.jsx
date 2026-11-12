import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Card from './components/Card/Card';
import Lista from './components/Lista/Lista';

function App() {
  const cards = [
    {
      id: 1,
      titulo: 'JSX',
      descricao: 'Sintaxe que permite escrever HTML dentro do JavaScript.',
    },
    {
      id: 2,
      titulo: 'Componentes',
      descricao: 'Pedaços reutilizáveis da interface, criados como funções.',
    },
    {
      id: 3,
      titulo: 'Props',
      descricao: 'Dados passados de um componente pai para um componente filho.',
    },
  ];

  const tecnologias = ['HTML', 'CSS', 'JavaScript', 'React', 'Vite'];

  return (
    <>
      <Header titulo="Meu Primeiro App React" />

      <main className="conteudo">
        <section className="cards">
          {cards.map((card) => (
            <Card key={card.id} titulo={card.titulo} descricao={card.descricao} />
          ))}
        </section>

        <section>
          <h2>Tecnologias estudadas</h2>
          <Lista itens={tecnologias} />
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
