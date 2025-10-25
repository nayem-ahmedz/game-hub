import { useLocation } from "react-router";
import { useState } from "react";
import { toast } from "react-toastify";

export default function ForgotPassword() {
    const location = useLocation();
    const prefilledEmail = location.state?.email || '';
    const [email, setEmail] = useState(prefilledEmail);

    const handleReset = (e) => {
        e.preventDefault();
        if (!email){
            toast('Please enter your email');
            return;
        }
        // Redirect to Gmail
        window.open(`https://mail.google.com/mail/u/0/#inbox?compose=new&to=${email}`, '_blank');
    }
    return (
        <section className="hero min-h-[80vh]">
            <div className="hero-content w-full max-w-md">
                <div className="card bg-base-100 w-full shadow-2xl p-6">
                    <h1 className="text-3xl font-semibold mb-4 text-center">Reset Password</h1>
                    <form onSubmit={handleReset}>
                        <label className="label">Email</label>
                        <input
                            type="email"
                            className="input w-full placeholder:opacity-50 mb-4"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <button type="submit" className="btn btn-primary w-full">Reset Password</button>
                    </form>
                </div>
            </div>
        </section>
    );
}