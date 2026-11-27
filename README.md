# Minha Pokédex - Primeiro App React

Primeira aplicação React criada com **Vite**, aplicando os conceitos iniciais de **JSX** e **componentização**. O tema é uma Pokédex: os Cards mostram os Pokémon iniciais (nome, descrição e imagem recebidos via props) e a Lista mostra a minha equipe.

**Autor:** Luiz Felipe

## Como rodar

```bash
npm install
npm run dev
```

## Estrutura

```
src/
├── components/
│   ├── Header/Header.jsx   → título da página (recebe a prop "titulo")
│   ├── Footer/Footer.jsx   → texto de rodapé
│   ├── Card/Card.jsx       → card de Pokémon que recebe titulo, descricao e imagem via props
│   └── Lista/Lista.jsx     → recebe a equipe (array de strings) e renderiza um <ul> com .map()
├── App.jsx                 → importa e renderiza os componentes dentro de um Fragment <> </>
├── main.jsx
└── index.css
```

## Partes do exercício

- **Parte 1:** projeto criado com `npm create vite@latest` (template React), boilerplate removido (logos, `App.css`, contador) e pasta `src/components` criada.
- **Parte 2:** componentes `Header`, `Footer` e `Card` (com props). O `App` importa e renderiza os três usando um Fragment (`<> </>`) como elemento raiz único.
- **Parte 3:** componente `Lista` que recebe um array de strings via props e renderiza um `<ul>` usando `.map()`, com uma prop `key` única em cada `<li>`.
- **Parte 4:** reflexão abaixo.

## Reflexão: imperativo x declarativo

**Explique a diferença entre a abordagem imperativa (JavaScript puro/manipulação do DOM) e a declarativa (React). Por que o Virtual DOM otimiza a performance?**

Na **abordagem imperativa**, com JavaScript puro, o programador diz ao navegador *como* fazer cada passo: selecionar o elemento (`document.querySelector`), criar nós (`createElement`), alterar textos e classes, adicionar e remover filhos. Sempre que os dados mudam, é preciso lembrar de atualizar manualmente cada parte da tela afetada. Em aplicações grandes isso gera código repetitivo e fácil de quebrar, porque a tela e os dados podem ficar fora de sincronia.

Na **abordagem declarativa**, com React, o programador descreve *o que* a tela deve mostrar para um determinado estado. O componente é uma função que recebe dados (props/estado) e retorna JSX. Quando os dados mudam, o React chama a função de novo e cuida sozinho de atualizar o DOM. O foco sai de "como mexer no DOM" e vai para "como a interface deve ficar", o que deixa o código mais previsível, fácil de ler e reutilizável em componentes.

O **Virtual DOM** é uma representação da interface em objetos JavaScript, guardada em memória. Mexer no DOM real é caro, porque cada alteração pode fazer o navegador recalcular estilos e layout e repintar a tela. Quando o estado muda, o React cria uma nova árvore virtual e a compara com a anterior (processo chamado *diffing* ou *reconciliação*). Assim ele descobre exatamente o que mudou e aplica no DOM real só essas diferenças, agrupando as atualizações. Comparar objetos em memória é muito mais barato do que manipular o DOM, então o resultado é menos operações no navegador e melhor desempenho. As `key` nas listas ajudam nesse processo, pois permitem ao React identificar quais itens foram adicionados, removidos ou reordenados.
