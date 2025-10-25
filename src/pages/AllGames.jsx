import { useState } from "react";
import { useLoaderData } from "react-router";
import GameCard from "../comps/utils/GameCard";

export default function AllGames(){
    const [games, setGames] = useState(useLoaderData());
    return(
        <section className="p-4 pb-16">
            <title>All Games</title>
            <h2 className="text-3xl md:text-4xl text-center pt-6 text-neutral">All Games</h2>
            <p className="text-center text-xl pt-2 mb-6 text-neutral">Check out the best PC games, from our collections</p>
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
                {
                    games.map(game => <GameCard key={game.id} game={game}/>)
                }
            </section>
        </section>
    );
}