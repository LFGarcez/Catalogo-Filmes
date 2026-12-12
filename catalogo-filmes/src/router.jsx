import { createRootRoute, createRoute, createRouter, Outlet } from "@tanstack/react-router";
import HomePage from "./pages/HomePage";
import DetailsPage from "./pages/DetailsPage";

//rota principal
const rootRoute = createRootRoute({
    component: Outlet
})

//rota da pagina inicail 
const homeRoute = createRoute ({
    getParentRoute: () => rootRoute,
    path: '/',
    component: HomePage
})

//rota de detalhes dos filmes
const detailsRoute = createRoute ({
    getParentRoute: () => rootRoute,
    path: '/movie/$id',
    component: DetailsPage
})

//rotas da aplicacao agrupada
const routeTree = rootRoute.addChildren([
    homeRoute,
    detailsRoute
])

//gerenciador de rotas
const router = createRouter({
    routeTree
})

export default router