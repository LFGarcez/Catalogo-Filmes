import { Link } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { getPopularMovies } from '../services/movieService'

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
                <div key={movie.id}>

                    <Link 
                        to = "/movie/$id" 
                        params = {{id: String(movie.id)}}>
                        {movie.title}
                    </Link>

                </div>
            ))}
        
        </div>      
    )
}

export default HomePage