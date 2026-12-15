import { Link } from "@tanstack/react-router";
import { CalendarDays, Film } from "lucide-react";

const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

function MovieCard({ movie }) {
  return (
    <Link
      to="/movie/$id"
      params={{ id: String(movie.id) }}
      className="group block 
      bg-white 
      overflow-hidden
      rounded-xl
      border
      border-slate-200 
      shadow-sm
      hover:shadow-lg
      hover:-translate-y-1 
      transition-all 
      duration-300"
    >

      <div className="overflow-hidden">
        {movie.poster_path ? (
          <img
            src={`${IMAGE_URL}${movie.poster_path}`}
            alt={movie.title}
            loading="lazy"
            className="w-full 
            aspect-2/3 
            object-cover 
            group-hovr:scale-105
            transition-transform
            duration-300"
          />

        ) : (

          <div
            className="aspect-2/3 
          bg-slate-200 
          flex 
          flex-col
          items-center 
          justify-center
          gap-2
          text-slate-500"
          >
            <Film size={32} />
            <span>Sem poster</span>

          </div>
        )}

      </div>

      <div className="p-4">

        <h2 className="font-semibold 
        text-blue-950 
        group-hover:text-blue-600 
        transition-colors 
        mb-2"
        >
          {movie.title}
        </h2>

        <div className="flex items-center gap-2 text-sm text-slate-500">
          <CalendarDays size={16} />

          <span>
            {movie.release_date?.slice(0, 4) || "Ano desconhecido"}
          </span>

        </div>

      </div>

    </Link>
  )
}

export default MovieCard;
