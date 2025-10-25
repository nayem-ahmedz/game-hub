import { Link } from "react-router";

export default function GameCard({game}) {
    return (
        <Link to={`/game-details/${game.id}`}>
            <div className="card bg-base-100 shadow-sm h-full">
                <figure className="aspect-3/2">
                    <img src={game.coverPhoto} alt={game.title} className="w-full h-full" />
                </figure>
                <div className="card-body p-4 md:p-6">
                    <div className="badge badge-secondary">{game.category}</div>
                    <h2 className="card-title text-xl md:text-2xl">{game.title}</h2>
                    <p className="text-base font-medium">By {game.developer}</p>
                    <p>{game.description}</p>
                </div>
            </div>
        </Link>
    );
}