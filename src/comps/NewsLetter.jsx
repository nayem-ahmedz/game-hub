import Email from '../assets/email.png';

export default function NewsLetter() {
    return (
        <section className="hero">
            <div className="hero-content flex-col lg:flex-row gap-0">
                <img src={Email} className="w-full max-w-sm rounded-lg" />
                <div>
                    <h1 className="text-5xl font-bold text-neutral">Never miss the New Games!</h1>
                    <p className='text-xl py-6 text-neutral'>Get updates regulary by subcribing to our newsletter</p>
                    <div className="join">
                        <input className="input join-item" placeholder="Email" />
                        <button className="btn btn-secondary join-item rounded-r-full">Subscribe</button>
                    </div>
                </div>
            </div>
        </section>
    );
}