import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getPopularMovies } from "../services/movieService";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";

function HomePage() {
  const [search, setSearch] = useState("");

  const { data, isPending, isError, error } = useQuery({
    queryKey: ["popularMovies"],
    queryFn: getPopularMovies,
  });

  if (isPending) {
    return <p>Carregando Filmes...</p>;
  }

  if (isError) {
    return <p>Erro: {error.message}</p>;
  }

  const filteredMovies = data.results.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase().trim()),
  );

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Catálogo de Filmes</h1>

      <SearchBar search={search} setSearch={setSearch} />

      {filteredMovies.length === 0 ? (
        <p className="text-center text-gray-500">Nenhum filtro encontrado</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default HomePage;
