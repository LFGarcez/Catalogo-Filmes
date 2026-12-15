import { useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getPopularMovies } from "../services/movieService";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import LoadingSpinner from "../components/LoadingSpinner";

function HomePage() {
  const [search, setSearch] = useState("");

  const { data, 
    isPending, 
    isError, 
    error, 
    fetchNextPage, 
    hasNextPage, 
    isFetchingNextPage, 
    isFetching, 
    isFetchNextPageError } = useInfiniteQuery({
    
    queryKey: ['popularMoviesInfinite'],
    
    queryFn: ({pageParam}) => getPopularMovies(pageParam),
    
    initialPageParam: 1,
    
    getNextPageParam: (ultimaPagina) => {

      if (ultimaPagina.page < Math.min(ultimaPagina.total_pages, 500)) {
        return ultimaPagina.page + 1
      }

      return undefined
    }
  });

  if (isPending) {
    return <LoadingSpinner mensagem="Carregando filmes..." />
  }

  if (isError && !data) {
    return <p>Erro: {error.message}</p>;
  }

  const todosFilmes = data.pages.flatMap(
    (pagina) => pagina.results
  )

  const filmesUnicos = todosFilmes.filter(
    (filme, index, lista) =>
      index === lista.findIndex(
        (item) => item.id === filme.id
      )
  )

  const filteredMovies = filmesUnicos.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase().trim()),
  );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
      <section className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-blue-950 mb-3">
          Explore o mundo do cinema
        </h1>

        <SearchBar search={search} setSearch={setSearch} />
      </section>

      <section>
        <div className="flex items-center justify-between gap-3 mb-5">
          <h2 className="text-xl font-bold text-blue-950">Filmes populares</h2>

        </div>

        {filteredMovies.length === 0 ? (
          <p className="text-center text-slate-500 py-12">
            Nenhum filme encontrado.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}

        {isFetchNextPageError && (
          <p className= "text-center text-red-600 mt-6">
            Não foi possível carregar mais filmes.
          </p>
        )}

        {hasNextPage && (
          <div className= "felx justify-center mt-8">

            <button type= "button"
              onClick={() => fetchNextPage()}
              disabled={isFetching}
              className="bg-blue-950 
              text-white 
                px-6 py-3 
                rounded-lg 
              hover:bg-blue-800 
                cursor-pointer 
                disabled:opacity-50"
            >
              {isFetchingNextPage
                ? 'Carregando filmes...'
                : 'Carregar mais filmes'
              }
            </button>            
          </div>
        )}

      </section>
    </main>
  );
}

export default HomePage;
