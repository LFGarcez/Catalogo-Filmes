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
      </section>
    </main>
  );
}

export default HomePage;
