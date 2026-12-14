import { Link, useParams } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { getMovieDetails } from '../services/movieService'

const IMAGE_URL = 'https://image.tmdb.org/t/p/w500'

function DetailsPage() {
    const {id} = useParams({ from: '/movie/$id'})

    const { data, isPending, isError, error } = useQuery({
        queryKey: ['movieDetails', id],
        queryFn: () => getMovieDetails(id)
    })

    if (isPending) {
        return <p>Carregando detalhes do filme...</p>
    }

    if (isError) {
        return <p>Erro: {error.message}</p>
    }

    return (
        <div className= "p-8" >

            <Link
                to="/"
                className="text-blue-500 underline"
            >
                    Voltar para catálogo
            </Link>

            <div className="flex flex-col md:flex-row gap-8 mt-6">

                {data.poster_path ? (
                    <img
                        src={`${IMAGE_URL}${data.poster_path}`}
                        alt={data.title}
                        className="w-full max-w-sm rounded-lg"
                    />
                ) : (
                    <div className="w-full 
                    max-w-sm 
                    aspect-2/3 
                    bg-gray-200 flex 
                    items-center 
                    justify-center 
                    rounded-lg"
                    >
                        Sem pôster
                    </div>
                )}

                <div className="flex-1">

                    <h1 className="text-3xl font-bold mb-4">
                        {data.title}
                    </h1>

                    <p className="mb-4">
                        <strong>Data de lançamento: </strong>
                        {data.release_date
                            ? data.release_date.split('-').reverse().join('/')
                            : 'Não informada'}
                    </p>

                    <h2 className="text-xl font-bold mb-2">
                        Sinopse
                    </h2>

                    <p>
                        {data.overview || 'Sinopse não disponível.'}
                    </p>

                </div>

            </div>

        </div>
    )
}

export default DetailsPage