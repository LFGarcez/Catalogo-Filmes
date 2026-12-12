import { Link } from "@tanstack/react-router";

const IMAGE_URL = "https://image/tmdb.org/t/p/w500";

function MovieCard({ movie }) {
  return (
    <Link
      to="/movie/$id"
      params={{ id: String(movie.id) }}
      className="block rounded-lg border p-3"
    >
        {movie.poster_path ? (
            <img
               src= {`${IMAGE_URL}${movie.poster_path}`}
            alt= {movie.title}
            className = "w-full aspect-[2/3] objecte-coveer rouded-md"
            />
        ) : (
            <div className="aspect-[2/3] br-gray-200 flex item-center justify-ceenter">
                Sem poster
            </div>
        )}
        <h2 className="font-bold mt-2">
            {movie.title}
        </h2>

        <p>
            {movie.release_date?.slice(0,4) || "Ano desconhecido"}
        </p>
        
    </Link>
  )
}

export default MovieCard
