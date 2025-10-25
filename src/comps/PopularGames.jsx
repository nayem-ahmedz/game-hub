import { useEffect, useState } from "react";
import GameCard from "./utils/GameCard";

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
            <h2 className="text-center text-3xl font-semibold mb-3 text-neutral">Popular Games</h2>
            <p className="text-center mb-4 text-neutral">Check out the best games having higher ratings from world top gamers</p>
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 p-4">
                {
                    games.map(game => <GameCard key={game.id} game={game} />)
                }
            </section>
        </section>
    );
}