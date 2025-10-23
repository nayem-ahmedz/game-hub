import { createBrowserRouter } from "react-router";
import Root from "../comps/layout/Root";
import NoPage from "../pages/NoPage";
import Login from "../comps/auth/Login";
import Register from "../comps/auth/Register";
import Home from "../comps/layout/Home";
import AuthLayout from "../comps/auth/AuthLayout";
import GameDetails from "../pages/GameDetails";
import PrivateRoute from "./PrivateRoute";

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
            { path: '/game-details/:id', element: <PrivateRoute><GameDetails /></PrivateRoute> },
            { path: '/*', Component: NoPage }
        ]
    }
]);