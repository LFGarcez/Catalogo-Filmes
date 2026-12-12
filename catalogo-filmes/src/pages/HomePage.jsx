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
            <h1 className = "text-3x1 folt bold">
                Catalogo de Filmes
            </h1>

            {data.results.map((movie) => (
               <MovieCard key={movie.id} movie={movie} />
            ))}
        
        </div>      
    )
}

export default HomePage