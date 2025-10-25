import { createBrowserRouter } from "react-router";
import { lazy } from "react";
import Root from "../comps/layout/Root";
import Home from "../comps/layout/Home";
import AuthLayout from '../comps/auth/AuthLayout';
// lazy loading component
const NoPage = lazy(() => import('../pages/NoPage'));
const Login = lazy(() => import('../comps/auth/Login'));
const Register = lazy(() => import('../comps/auth/Register'));
const GameDetails = lazy(() => import('../pages/GameDetails'));
const Dashboard = lazy(() => import('../pages/Dashboard'));
const AllGames = lazy(() => import('../pages/AllGames'));
const About = lazy(() => import('../pages/About'));
import PrivateRoute from "./PrivateRoute";
import Loading from "../comps/utils/Loading";
import SuspenseWrapper from "../comps/utils/SuspenseWrapper";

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
                    { index: true, element: <SuspenseWrapper><Login /></SuspenseWrapper> },
                    { path: 'login', element: <SuspenseWrapper><Login /></SuspenseWrapper> },
                    { path: 'register', element: <SuspenseWrapper><Register /></SuspenseWrapper> }
                ]
            },
            { path: '/about-us', element: <SuspenseWrapper><About /></SuspenseWrapper>},
            { 
                path: '/game-details',
                loader: () => fetch('/data/games.json'),
                element: <SuspenseWrapper><AllGames /></SuspenseWrapper>
            },
            { path: '/game-details/:id', element: <PrivateRoute> <SuspenseWrapper><GameDetails /></SuspenseWrapper> </PrivateRoute> },
            { path: '/dashboard', element: <PrivateRoute> <SuspenseWrapper><Dashboard /></SuspenseWrapper> </PrivateRoute> },
            { path: '/*', element: <SuspenseWrapper><NoPage /></SuspenseWrapper> }
        ]
    }
]);