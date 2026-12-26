import { useState } from "react";
import { Link } from "react-router-dom";
import "./Auth.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        if (email === "" || password === "") {
            setError("Please fill in all fields.");
            return;
        }
        setError("");
    };
    return (
        <div className="auth-page">
            <div className="auth-card">
                <p className="auth-label">BOOKSHARE COMMUNITY</p>
                <h1>Welcome back</h1>
                <p className="auth-description">Log in to your BookShare account.</p>
                <form className="auth-form" onSubmit={handleSubmit}>
                    {error !== "" && <p className="auth-error">{error}</p>}
                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" placeholder="Enter your email"
                        value={email} onChange={e => setEmail(e.target.value)} />
                    <label htmlFor="password">Password</label>
                    <input id="password" type="password" placeholder="Enter your password"
                        value={password} onChange={e => setPassword(e.target.value)} />
                    <button className="auth-btn" type="submit">Log In</button>
                </form>
                <p className="auth-switch">Don't have an account? <Link to="/register">Register</Link></p>
            </div>
        </div>
    );
}
export default Login;