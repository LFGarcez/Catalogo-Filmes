import { useQuery } from '@tanstack/react-query'
import { getPopularMovies } from '../services/movieService'
import MovieCard from '../components/MovieCard'

function HomePage() {

    const { data, isPending, isError, error } = useQuery({
        queryKey: ['popularMovies'],
        queryFn: getPopularMovies
    })

    if (isPending) {
        return <p>Carregando Filmes...</p>
    }

    if (isError){
        return <p>Erro: {error.message}</p>
    }

    return(
        <div className = "p-8">
            <h1 className = "text-3x1 folt bold mb-6">
                Catalogo de Filmes
            </h1>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">

            {data.results.map((movie) => (
               <MovieCard key={movie.id} movie={movie} />
            ))}

            </div>
        
        </div>      
    )
}

export default HomePage