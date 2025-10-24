import { useEffect, useState } from "react";
import { Link } from "react-router";

function Card({game}) {
    return (
        <Link to={`/game-details/${game.id}`}>
            <div className="card bg-base-100 shadow-sm h-full">
                <figure>
                    <img
                        src={game.coverPhoto} alt={game.title} />
                </figure>
                <div className="card-body p-4 md:p-6">
                    <h2 className="card-title">
                        <span className="text-xl lg:text-2xl">{ game.title }</span>
                        <div className="badge badge-secondary">{game.category}</div>
                    </h2>
                    <p className="text-base font-medium">By {game.developer}</p>
                    <p>{game.description}</p>
                </div>
            </div>
        </Link>
    );
}

export default function PopularGames() {
    const [games, setGames] = useState([]);
    useEffect(() => {
        fetch('/data/games.json')
            .then(res => res.json())
            .then(data => {
                const popular = [...data].sort((a, b) => b.ratings - a.ratings).slice(0, 3);
                setGames(popular);
            })
    }, []);
    return (
        <section className="py-10">
            <h2 className="text-center text-3xl font-semibold mb-3">Popular Games</h2>
            <p className="text-center mb-4">Check out the best games having higher ratings from world top gamers</p>
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 p-4">
                {
                    games.map(game => <Card key={game.id} game={game} />)
                }
            </section>
        </section>
    );
}