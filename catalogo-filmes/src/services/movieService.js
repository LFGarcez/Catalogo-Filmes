const API_KEY = import.meta.env.VITE_TMDB_API_KEY

const BASE_URL = 'https://api.themoviedb.org/3'

export async function getPopularMovies(pagina = 1) {

    const response = await fetch(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=pt-BR&page=${pagina}`
    )

    if (!response.ok) {
        throw new Error('Erro ao buscar filmes populares')
    }

    const data = await response.json()

    return data
}

export async function getMovieDetails(id) {

    const response = await fetch(
        `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=pt-BR`
    )

    if (!response.ok) {
        throw new Error('Erro ao buscar detalhes do filme')
    }

    const data = await response.json()

    return data
}