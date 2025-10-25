export default function Loading() {
    return (
        <section className="hero bg-base-200 min-h-screen">
            <div className="hero-content text-center">
                <div className="max-w-md flex gap-2 items-end">
                    <h2 className="text-2xl md:text-4xl">Generating</h2>
                    <span className="loading loading-dots loading-xl"></span>
                </div>
            </div>
        </section>
    );
}