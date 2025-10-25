import { Link } from "react-router";

export default function NoGame() {
    return (
        <section className="hero bg-base-200 min-h-[70vh]">
            <title>Game Not Found</title>
            <div className="hero-content text-center">
                <div className="max-w-lg">
                    <h1 className="text-3xl md:text-5xl font-bold">Game Not Found !</h1>
                    <p className="py-5">Looks like you have followed a incorrect link or the game is removed</p>
                    <Link to='/' className="btn btn-primary">Back to Home</Link>
                </div>
            </div>
        </section>
    );
}