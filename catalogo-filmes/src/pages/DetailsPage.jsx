import { Link, useParams } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { getMovieDetails } from "../services/movieService";
import { ArrowLeft, CalendarDays, Film } from "lucide-react";
import LoadingSpinner from "../components/LoadingSpinner";

const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

function DetailsPage() {
  const { id } = useParams({ from: "/movie/$id" });

  const { data, isPending, isError, error } = useQuery({
    queryKey: ["movieDetails", id],
    queryFn: () => getMovieDetails(id),
  });

  if (isPending) {
    return <LoadingSpinner mensagem = "Carregando detalhes do filme..."/>
  }

  if (isError) {
    return <p>Erro: {error.message}</p>;
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
      <Link
        to="/"
        className="inline-flex 
        items-center gap-2 
        text-blue-800 
        hover:text-blue-600 
        font-medium mb-6 
        transition-colors"
      >
        <ArrowLeft size={20} />
        Voltar ao catálogo
      </Link>

      <section
        className="bg-white 
        rounded-2xl 
        border 
        border-slate-200 
        shadow-sm p-4 
        sm:p-8"
      >
        <div className="flex flex-col md:flex-row items-start gap-8">
          {data.poster_path ? (
            <img
              src={`${IMAGE_URL}${data.poster_path}`}
              alt={data.title}
              className="w-full 
              max-w-xs 
              mx-auto md:mx-0 
              aspect-2/3 
              object-cover 
              rounded-xl 
              shadow-md"
            />

          ) : (
            
            <div className="w-full max-w-xs 
            mx-auto md:mx-0 
            aspect-2/3 
            bg-slate-200 
            rounded-xl 
            flex flex-col 
            items-center 
            justify-center 
            gap-2 
            text-slate-500"
            >

              <Film size={40} />
              <span>Sem pôster</span>
            </div>
          )}

          <div className="flex-1 min-w-0">

            <h1 className="text-3xl sm:text-4xl font-bold text-blue-950 mb-4">
              {data.title}
            </h1>

            <div className="flex items-center gap-2 text-slate-500 mb-6">
              
              <CalendarDays size={20} />

              <span>

                {data.release_date
                  ? data.release_date.split("-").reverse().join("/")
                  : "Data não informada"}
              </span>

            </div>

            <div className="border-t border-slate-200 pt-6">

              <h2 className="text-xl font-semibold text-blue-950 mb-3">
                Sinopse
              </h2>

              <p className="text-slate-600 leading-relaxed">
                {data.overview || "Sinopse não disponível."}
              </p>

            </div>

          </div>

        </div>

      </section>

    </main>
  )
}

export default DetailsPage;
