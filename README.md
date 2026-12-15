# Catálogo de Filmes

Aplicação web desenvolvida sobre um catálogo de filmes. O catálogo apresenta filmes populares do The Movie Database (TMDb), permite pesquisar por título entre os filmes carregados e consultar os detalhes de cada filme.

## Tecnologias utilizadas

- React e JavaScript (JSX)
- Vite
- Tailwind CSS
- TanStack Router — navegação entre páginas
- TanStack Query — consultas, cache, estados de carregamento e paginação
- Lucide React — ícones
- ESLint — análise estática do código
- TMDb API — informações e imagens dos filmes

## Funcionalidades implementadas

- Página inicial com filmes populares obtidos da API por meio do TanStack Query.
- Componente `MovieCard` com pôster, título e ano de lançamento.
- Componente `SearchBar` com filtragem local por título.
- Navegação com TanStack Router para a página de detalhes (`/movie/$id`).
- Consulta individual do filme com `useQuery`, exibindo pôster, título, sinopse e data completa de lançamento.
- Layout responsivo para dispositivos móveis e computadores.

- Indicador de carregamento (`LoadingSpinner`).
- Mensagem quando a pesquisa não encontra resultados.
- Paginação por meio do botão **Carregar mais filmes**.

## Como executar o projeto

### Pré-requisitos

- Git
- Node.js 24 LTS (recomendado) e npm
- Uma chave de API v3 do TMDb, disponível em [Configurações de API do TMDb](https://www.themoviedb.org/settings/api).

### Instalação

Clone o repositório e acesse a pasta da aplicação:

```bash
git clone https://github.com/LFGarcez/Catalogo-Filmes.git
cd Catalogo-Filmes/catalogo-filmes
npm ci
```

Crie um arquivo `.env.local` na pasta `catalogo-filmes`. Utilize o `.env.example` como referência e informe sua própria chave da API:

```env
VITE_TMDB_API_KEY=sua_chave_da_api
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse o endereço exibido no terminal (normalmente `http://localhost:5173`).


A comunicação com a API está centralizada em `movieService.js`. O roteamento é configurado em `router.jsx`, e o `RootLayout` compartilha o cabeçalho entre as páginas por meio do `Outlet`. Os componentes reutilizáveis ficam separados das páginas.

## Observações e decisões técnicas

- A pesquisa é realizada no lado do cliente, entre os filmes já carregados. Ao carregar mais filmes, a busca passa a considerar os novos resultados.
- A paginação utiliza as páginas de resultados do TMDb.
- O projeto utiliza JavaScript. Debounce e TypeScript não foram implementados.
- Antes de iniciar este projeto, eu já possuía conhecimentos básicos em React e JavaScript, porém ainda não tinha experiência com Tailwind CSS e TanStack Query. Durante o desenvolvimento, utilizei o ChatGPT como ferramenta de apoio ao aprendizado dessas tecnologias, à compreensão dos conceitos e à implementação de funcionalidades.

