import { useContext } from "react";
import AuthContext from "../context/AuthContext";
import { Link } from "react-router";

export default function MyProfile() {
    const { currentUser } = useContext(AuthContext);
    return (
        <section className="hero py-10">
            <title>User Profile</title>
            <div className="hero-content flex-col lg:flex-row lg:*:w-1/2">
                <div>
                    <div className="avatar w-full justify-center">
                        <div className="rounded-xl">
                            <img
                                src={currentUser.photoURL}
                                className="mx-auto max-w-xs"
                                alt="user profile"
                                onError={e => {
                                    e.target.onerror = null;
                                    e.target.src = '/placeholder-image.jpg';
                                }}
                            />
                        </div>
                    </div>
                    <h2 className="text-center text-2xl mt-3">{currentUser.displayName}</h2>
                </div>
                <div>
                    <h1 className="text-4xl font-bold border-b-2 pb-2 border-gray-300">My Profile!</h1>
                    <p className="py-6">Welcome to GameHub user Profile. Check out your favorite games, wishlist and update information about you</p>
                    <h3 className="text-xl mb-3">User Information</h3>
                    <div className="rounded-box border border-base-content/10 bg-base-100 p-4">
                        <div className="divide-y divide-base-content/10">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 py-3">
                                <p className="text-sm text-base-content/70 min-w-28">Name</p>
                                <p className="font-medium break-all">{currentUser.displayName}</p>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 py-3">
                                <p className="text-sm text-base-content/70 min-w-28">Email</p>
                                <p className="font-medium break-all">{currentUser.email}</p>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 py-3">
                                <p className="text-sm text-base-content/70 min-w-28">Photo URL</p>
                                <p className="font-medium break-all">{currentUser.photoURL}</p>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 py-3">
                                <p className="text-sm text-base-content/70 min-w-28">Email Verified</p>
                                <p className="font-medium break-all">
                                    {currentUser.emailVerified ? 'Yes' : 'No'}
                                </p>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 py-3">
                                <p className="text-sm text-base-content/70 min-w-28">Logged in by</p>
                                <p className="font-medium break-all">
                                    {currentUser.providerData[0].providerId}
                                </p>
                            </div>
                        </div>
                    </div>
                    <p className="text-center mt-4"> <Link to='edit' className="btn btn-outline btn-primary">Update</Link> </p>
                </div>
            </div>
        </section>
    );
}