import { Navigate } from "react-router"

export default function PrivateRoute({ children }) {
    const user = true;
    if (!user) {
        return <Navigate to='/auth/login' />
    }
    return (children);
}