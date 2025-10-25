import { useContext } from "react";
import { Navigate } from "react-router"
import AuthContext from "../context/AuthContext";
import Loading from "../comps/utils/Loading";

export default function PrivateRoute({ children }) {
    const {currentUser, loading} = useContext(AuthContext);
    if(loading){
        return <Loading />;
    }
    if (!currentUser) {
        return <Navigate to='/auth/login' />
    }
    return (children);
}