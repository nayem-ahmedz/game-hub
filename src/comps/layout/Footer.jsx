import { Link } from 'react-router';
import Logo from '../../assets/logo.png';

export default function Footer() {
    return (
        <footer className="bg-base-200">
            <section className="footer sm:footer-horizontal text-base-content p-10 containerr">
                <aside>
                    <Link to='/'>
                        <img src={Logo} alt='logo' className='w-24 h-auto object-contain' />
                    </Link>
                    <p>
                        Exploring best games in the world <br />
                        Since 2025
                    </p>
                </aside>
                <nav>
                    <h6 className="footer-title">Navigation</h6>
                    <Link to='/dashboard' className="link link-hover">Dashboard</Link>
                    <Link to='/auth/login' className="link link-hover">Login</Link>
                    <Link to='/auth/register' className="link link-hover">Register</Link>
                    <Link to='/about-us' className="link link-hover">About Us</Link>
                </nav>
                <nav>
                    <h6 className="footer-title">Products</h6>
                    <Link to='/game-details' className="link link-hover">All Games</Link>
                    <Link to='/' className="link link-hover">Popular Games</Link>
                    <Link to='/updates' className="link link-hover">New Updates</Link>
                </nav>
                <nav>
                    <h6 className="footer-title">Developer Info</h6>
                    <a href='https://nayem-ahmed.vercel.app/' target="_blank" rel="noopener noreferrer" className="link link-hover">Portfolio</a>
                    <a href='https://www.linkedin.com/in/nayem-ahmedz/' target="_blank" rel="noopener noreferrer" className="link link-hover">Linkedin</a>
                    <a href='https://github.com/nayem-ahmedz' target="_blank" rel="noopener noreferrer" className="link link-hover">GitHub</a>
                </nav>
            </section>
        </footer>
    );
}