import { useState } from "react";
import { Link, useLoaderData, useParams } from "react-router";
import NoGame from "./NoGame";

export default function GameDetails() {
    const params = useParams();
    const gameId = params.id;
    const allGames = useLoaderData();
    const [game, setGame] = useState(allGames.find(game => game.id === gameId));
    if(!game){
        return <NoGame />;
    }
    return (
        <section className="hero min-h-screen" style={{ backgroundImage: `url(${game.coverPhoto})`, }}>
            <title>Game Details</title>
            <div className="hero-overlay"></div>
            <div className="hero-content flex-col lg:flex-row lg:*:w-1/2">
                <div>
                    <div className="avatar w-full justify-center">
                        <div className="rounded-xl aspect-square">
                            <img
                                src={game.coverPhoto}
                                className="mx-auto max-w-md w-full h-full"
                                alt={game.title}
                                onError={e => {
                                    e.target.onerror = null;
                                    e.target.src = '/placeholder-image.jpg';
                                }}
                            />
                        </div>
                    </div>
                </div>
                <div className="bg-base-100/80 p-4 md:p-6 rounded-xl">
                    <h1 className="text-4xl font-bold border-b-2 pb-2 border-gray-300">{game.title}</h1>
                    <div className="rounded-box border border-base-content/10 p-4">
                        <div className="divide-y divide-base-content/10">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 py-3">
                                <p className="text-sm text-base-content/70 min-w-28">Name</p>
                                <p className="font-medium break-all">{game.title}</p>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 py-3">
                                <p className="text-sm text-base-content/70 min-w-28">Description</p>
                                <p className="font-medium break-all">{game.description}</p>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 py-3">
                                <p className="text-sm text-base-content/70 min-w-28">Developped by</p>
                                <p className="font-medium break-all">{game.developer}</p>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 py-3">
                                <p className="text-sm text-base-content/70 min-w-28">Ratings</p>
                                <p className="font-medium break-all">{game.ratings}</p>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 py-3">
                                <p className="text-sm text-base-content/70 min-w-28">Category</p>
                                <p className="font-medium break-all">{game.category}</p>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 py-3">
                                <p className="text-sm text-base-content/70 min-w-28">Downloads</p>
                                <p className="font-medium break-all">{game.id * 1000}</p>
                            </div>
                        </div>
                    </div>
                    <p className="text-center mt-4">
                        <a href={game.downloadLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-primary">Download</a>
                    </p>
                </div>
            </div>
        </section>
    );
}