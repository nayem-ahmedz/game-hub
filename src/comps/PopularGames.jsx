import { Link } from "react-router";

function Card({game}) {
    return (
        <Link to={`/game-details/${game.id}`}>
            <div className="card bg-base-100 shadow-sm">
                <figure>
                    <img
                        src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">
                        Card Title
                        <div className="badge badge-secondary">NEW</div>
                    </h2>
                    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                    <div className="card-actions justify-end">
                        <div className="badge badge-outline">Fashion</div>
                        <div className="badge badge-outline">Products</div>
                    </div>
                </div>
            </div>
        </Link>
    );
}

export default function PopularGames() {
    const games = [
        {id: 1}, {id: 2}, {id: 3}
    ]
    return (
        <section className="py-10">
            <h2 className="text-center text-3xl mb-3">Popular Games</h2>
            <p className="text-center">Check out the best games having higher ratings from world top gamers</p>
            <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-5 p-4">
                {
                    games.map(game => <Card key={game.id} game={game} />)
                }
            </section>
        </section>
    );
}