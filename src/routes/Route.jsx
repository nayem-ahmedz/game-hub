import { createBrowserRouter } from "react-router";
import { lazy } from "react";
import Root from "../comps/layout/Root";
import AuthLayout from '../comps/auth/AuthLayout';
// lazy loading component
const Home = lazy(() => import('../comps/layout/Home'));
const NoPage = lazy(() => import('../pages/NoPage'));
const Login = lazy(() => import('../comps/auth/Login'));
const Register = lazy(() => import('../comps/auth/Register'));
const GameDetails = lazy(() => import('../pages/GameDetails'));
const Dashboard = lazy(() => import('../pages/Dashboard'));
const AllGames = lazy(() => import('../pages/AllGames'));
const About = lazy(() => import('../pages/About'));
const MyProfile = lazy(() => import('../pages/MyProfile'));
const EditProfile = lazy(() => import('../pages/EditProfile'));
const ForgotPassword = lazy(() => import('../comps/auth/ForgotPassword'));
import PrivateRoute from "./PrivateRoute";
import SuspenseWrapper from "../comps/utils/SuspenseWrapper";
import Loading from "../comps/utils/Loading";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            { index: true, element: <SuspenseWrapper><Home /></SuspenseWrapper> },
            { 
                path: '/auth',
                Component: AuthLayout,
                children: [
                    { index: true, element: <SuspenseWrapper><Login /></SuspenseWrapper> },
                    { path: 'login', element: <SuspenseWrapper><Login /></SuspenseWrapper> },
                    { path: 'register', element: <SuspenseWrapper><Register /></SuspenseWrapper> },
                    { path: 'forgot-password', element: <SuspenseWrapper><ForgotPassword /></SuspenseWrapper> },
                ]
            },
            {
                path: '/my-profile',
                element: <PrivateRoute> <SuspenseWrapper><MyProfile /></SuspenseWrapper> </PrivateRoute> },
            {
                path: '/about-us',
                element: <SuspenseWrapper><About /></SuspenseWrapper>},
            { 
                path: '/game-details',
                loader: () => fetch('/data/games.json'),
                element: <SuspenseWrapper><AllGames /></SuspenseWrapper>
            },
            {
                path: '/game-details/:id',
                loader: function(){ return fetch('/data/games.json') },
                element: <PrivateRoute> <SuspenseWrapper><GameDetails /></SuspenseWrapper> </PrivateRoute>,
                hydrateFallbackElement: <Loading />
            },
            {
                path: '/dashboard',
                element: <PrivateRoute> <SuspenseWrapper><Dashboard /></SuspenseWrapper> </PrivateRoute>
            },
            {
                path: '/*',
                element: <SuspenseWrapper><NoPage /></SuspenseWrapper>
            },
            {
                path: '/my-profile/edit',
                element: <PrivateRoute> <SuspenseWrapper><EditProfile /></SuspenseWrapper> </PrivateRoute>
            }
        ]
    }
]);