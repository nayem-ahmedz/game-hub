import { Link } from "react-router";

export default function NoPage() {
    return (
        <section className="hero bg-base-200 min-h-[70vh]">
            <title>404 Page Not Found</title>
            <div className="hero-content text-center">
                <div className="max-w-lg">
                    <h1 className="text-3xl md:text-5xl font-bold">404 Page Not Found !</h1>
                    <p className="py-5">Looks like you have followed a incorrect link</p>
                    <Link to='/' className="btn btn-primary">Back to Home</Link>
                </div>
            </div>
        </section>
    );
}