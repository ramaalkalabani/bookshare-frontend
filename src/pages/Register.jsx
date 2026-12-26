import { useState } from "react";
import { Link } from "react-router-dom";
import "./Auth.css";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [major, setMajor] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        if (name === "" || email === "" || major === "" || password === "" || confirmPassword === "") {
            setError("Please fill in all fields.");
            return;
        }
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        setError("");
    };
    return (
        <div className="auth-page">
            <div className="auth-card">
                <p className="auth-label">BOOKSHARE COMMUNITY</p>
                <h1>Join BookShare</h1>
                <p className="auth-description">Create your BookShare account.</p>
                <form className="auth-form" onSubmit={handleSubmit}>
                    {error !== "" && <p className="auth-error">{error}</p>}
                    <label htmlFor="name">Full Name</label>
                    <input id="name" type="text" placeholder="Enter your full name"
                        value={name} onChange={e => setName(e.target.value)} />
                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" placeholder="Enter your email"
                        value={email} onChange={e => setEmail(e.target.value)} />
                    <label htmlFor="major">Major</label>
                    <input id="major" type="text" placeholder="Enter your major"
                        value={major} onChange={e => setMajor(e.target.value)} />
                    <label htmlFor="password">Password</label>
                    <input id="password" type="password" placeholder="Create a password"
                        value={password} onChange={e => setPassword(e.target.value)} />
                    <label htmlFor="confirmPassword">Confirm Password</label>
                    <input id="confirmPassword" type="password" placeholder="Confirm your password"
                        value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
                    <button className="auth-btn" type="submit">Create Account</button>
                </form>
                <p className="auth-switch">
                    Already have an account? <Link to="/login">Log In</Link>
                </p>
            </div>
        </div>
    );
}
export default Register;