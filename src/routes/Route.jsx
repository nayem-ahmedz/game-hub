import { createBrowserRouter } from "react-router";
import Root from "../comps/layout/Root";
import NoPage from "../pages/NoPage";
import Login from "../comps/auth/Login";
import Register from "../comps/auth/Register";
import Home from "../comps/layout/Home";
import AuthLayout from "../comps/auth/AuthLayout";
import GameDetails from "../pages/GameDetails";
import PrivateRoute from "./PrivateRoute";
import Dashboard from "../pages/Dashboard";
import AllGames from "../pages/AllGames";
import Loading from "../comps/utils/Loading";
import About from "../pages/About";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            { index: true, Component: Home },
            { 
                path: '/auth',
                Component: AuthLayout,
                children: [
                    { index: true, Component: Login },
                    { path: 'login', Component: Login },
                    { path: 'register', Component: Register }
                ]
            },
            { path: '/about-us', Component: About},
            { path: '/game-details', loader: () => fetch('/data/games.json'), Component: AllGames, HydrateFallback: Loading },
            { path: '/game-details/:id', element: <PrivateRoute><GameDetails /></PrivateRoute> },
            { path: '/dashboard', element: <PrivateRoute><Dashboard /></PrivateRoute> },
            { path: '/*', Component: NoPage }
        ]
    }
]);