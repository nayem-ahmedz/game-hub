import { FaGithub, FaGlobe, FaLinkedin, FaReact } from "react-icons/fa";
import { SiDaisyui, SiFirebase, SiTailwindcss } from "react-icons/si";

export default function About() {
    const developerName = "Nayem Ahmed";
    const githubLink = "https://github.com/nayem-ahmedz"; // Replace with your GitHub
    const linkedinLink = "https://www.linkedin.com/in/nayem-ahmedz/"; // Replace with your LinkedIn
    const portfolioLink = "https://nayem-ahmed.vercel.app/";
    return (
        <section className="py-10">
            <div className="hero mx-auto rounded-lg mb-12">
                <div className="hero-content text-center">
                    <div className="max-w-3xl">
                        <h1 className="text-3xl md:text-5xl font-bold mb-4">
                            About GameHub
                        </h1>
                        <p className="text-xl md:text-2xl font-light opacity-90 animate__animated animate__fadeInUp">
                            Your ultimate guide to the world of video games. Discover, track, and explore.
                        </p>
                    </div>
                </div>
            </div>
            <div className="mx-auto px-4 md:px-8 max-w-4xl">
                <div className="card bg-base-100 shadow-xl mb-10 border border-base-300">
                    <div className="card-body">
                        <h2 className="card-title text-3xl mb-4 text-primary">Our Mission & Vision</h2>
                        <p className="text-lg">
                            GameHub is dedicated to providing a seamless and engaging experience for gamers worldwide.
                            We aim to be the go-to platform for up-to-date information on popular titles, detailed game descriptions,
                            and a comprehensive catalog to fuel your gaming passion. Our vision is to connect players with their next favorite game,
                            making discovery easy and enjoyable.
                        </p>
                        <p className="mt-4 text-lg">
                            This project focuses on delivering a responsive and intuitive user interface, ensuring that you can explore games
                            effortlessly across all devices. We're constantly working to enhance features and expnad our collections
                        </p>
                    </div>
                </div>

                <div className="card bg-base-100 shadow-xl border border-base-300">
                    <div className="card-body text-center">
                        <h2 className="card-title text-3xl mb-4">Meet the Developer</h2>
                        <div className="avatar mb-4 mx-auto">
                            <div className="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                                <img src="https://nayem-ahmed.vercel.app/media/nayem-ahmed2.webp" alt="Nayem Ahmed's photo" />
                            </div>
                        </div>
                        <h3 className="text-2xl font-semibold text-base-content">{developerName}</h3>
                        <h4 className="text-xl">Front-end Web Developer</h4>
                        <div className="flex justify-center gap-3 mt-2">
                            <a href={githubLink} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-circle text-primary text-3xl tooltip" data-tip="GitHub">
                                <FaGithub />
                            </a>
                            <a href={linkedinLink} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-circle text-info text-3xl tooltip" data-tip="LinkedIn">
                                <FaLinkedin />
                            </a>
                            {portfolioLink && (
                                <a href={portfolioLink} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-circle text-success text-3xl tooltip" data-tip="Portfolio">
                                    <FaGlobe />
                                </a>
                            )}
                        </div>
                        <p className="text-base md:text-lg mt-3 mb-4 text-left md:text-center">
                            This project was crafted with passion and a focus on demonstrating modern web development practices.
                            Utilizing the power of React, Firebase, and Tailwind CSS, Game Explorer showcases a robust and scalable application architecture.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4 my-3">
                            <span className="badge badge-lg badge-primary gap-2">
                                <FaReact className="text-xl" /> React
                            </span>
                            <span className="badge badge-lg badge-secondary gap-2">
                                <SiFirebase className="text-xl" /> Firebase
                            </span>
                            <span className="badge badge-lg badge-accent gap-2">
                                <SiTailwindcss className="text-xl" /> Tailwind CSS
                            </span>
                            <span className="badge badge-lg badge-info gap-2">
                                <SiDaisyui className="text-xl" /> DaisyUI
                            </span>
                            <span className="badge badge-lg badge-success gap-2">
                                <FaReact className="text-xl" /> React Router
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}