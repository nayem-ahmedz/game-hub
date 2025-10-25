import { useContext } from "react";
import PopularGames from "../comps/PopularGames";
import AuthContext from "../context/AuthContext";
import { Link } from "react-router";

export default function Dashboard() {
    const {currentUser} = useContext(AuthContext);
    return (
        <>
            <title>Dashboard</title>
            <div className="hero py-10">
                <div className="hero-content text-center">
                    <div className="max-w-md text-neutral">
                        <h3 className="text-2xl">Hello there!</h3>
                        <h1 className="text-4xl font-bold">{currentUser ? currentUser.displayName : 'Guest'}</h1>
                        <p className="py-6">Ready to start playing your favourite games?</p>
                        <Link to='/game-details' className="btn btn-primary">Explore Games</Link>
                    </div>
                </div>
            </div>
            <PopularGames />
        </>
    );
}