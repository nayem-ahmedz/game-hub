import { Outlet } from 'react-router';
import './root.css';
import Header from './Header';
import Footer from './Footer';
import AuthProvider from '../../context/AuthProvider';
import MyToastContainer from '../utils/MyToastContainer';

export default function Root() {
    return (
        <AuthProvider>
            <Header />
            <main className='containerr'>
                <Outlet />
            </main>
            <Footer />
            <MyToastContainer />
        </AuthProvider>
    );
}