import { useContext } from "react";
import { Navigate } from "react-router"
import AuthContext from "../context/AuthContext";

export default function PrivateRoute({ children }) {
    const {currentUser} = useContext(AuthContext);
    if (!currentUser) {
        return <Navigate to='/auth/login' />
    }
    return (children);
}