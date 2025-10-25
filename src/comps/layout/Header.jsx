import { Link } from 'react-router';
import Logo from '../../assets/logo.png';
import { useContext } from 'react';
import AuthContext from '../../context/AuthContext';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

export default function Header() {
    const { currentUser, logoutUser, loading } = useContext(AuthContext);
    const links = <>
        <li><Link to='/dashboard'>Dashboard</Link></li>
        <li><Link to='/game-details'>All Games</Link></li>
        <li><Link to='/about-us'>About Us</Link></li>
    </>
    const handleLogout = () => {
        Swal.fire({
            title: "Are you sure to Logout?",
            text: "You have to login again to get access!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, continue!"
        }).then((result) => {
            if (result.isConfirmed) {
                logoutUser()
                    .then(() => {
                        Swal.fire({
                            title: "Logged Out!",
                            text: "You have successfully logged out.",
                            icon: "success"
                        });
                    })
                    .catch(error => {
                        Swal.fire({
                            title: "OPPS!",
                            text: "Error loggin out.",
                            icon: "error"
                        });
                    });
            }
        });
    }
    return (
        <header className="bg-base-100 shadow-sm">
            <section className="navbar containerr">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {links}
                        </ul>
                    </div>
                    <Link to='/'>
                        <img src={Logo} alt='logo' className='w-24 h-auto object-contain' />
                    </Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end">
                    <div className='flex items-center gap-4'>
                        {
                            loading ? <span className="loading loading-dots loading-xl mr-5"></span> : currentUser ? 
                            <>
                                <div className="avatar">
                                    <div className="ring-primary ring-offset-base-100 w-12 rounded-full ring-2 ring-offset-2">
                                        <img src="https://img.daisyui.com/images/profile/demo/spiderperson@192.webp" />
                                    </div>
                                </div>
                                <button className='btn btn-error btn-outline' onClick={handleLogout}>Logout</button>
                            </>
                            : 
                            <>
                                <Link to='/auth/login' className="btn btn-ghost">Login</Link>
                                <Link to='/auth/register' className="btn btn-primary btn-outline">Register</Link>
                            </>
                        }
                    </div>
                </div>
            </section>
        </header>
    );
}