import { Link, useParams } from '@tanstack/react-router'

function DetailsPage() {
    const {id} = useParams({ from: '/movie/$id'})

    return (
        <div className= "p-8" >
            <h1 className= "text-3x1 font-bold"> 
                Detalhes do filme
            </h1>

            <p>Id do filme: {id}</p>

            <Link to= "/" className= "text-blue-500 underline">
                Voltar para Catalogo
            </Link>

        </div>
    )
}

export default DetailsPage