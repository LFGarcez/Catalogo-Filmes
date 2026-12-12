import { Link } from '@tanstack/react-router'

function HomePage() {
    return(
        <div className = "p-8">
            <h1 className = "text-3x1 folt bold">
                Catalogo de Filmes
            </h1>

            <p>Filmes populares</p>

            <Link to = "/movie/$id" params = {{id: '157337'}} className= "text-blue-500 underline">
                Ver detalhes do filme
            </Link>
        </div>      
    )
}

export default HomePage