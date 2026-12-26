import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
    return (
        <footer className="bookshare-footer">
            <div className="footer-content">
                <div className="footer-brand">
                    <h2>BookShare<span>.</span></h2>
                    <p>Giving books a second chapter, one student at a time.</p>
                </div>
                <div className="footer-links">
                    <h4>Quick Links</h4>
                    <Link to="/">Browse Books</Link>
                    <Link to="/login">Login</Link>
                    <Link to="/register">Register</Link>
                </div>
                <div className="footer-community">
                    <h4>Our Community</h4>
                    <p>Share knowledge.</p>
                    <p>Support students.</p>
                    <p>Give books a new home.</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>© 2026 BookShare. All rights reserved.</p>
                <p>For students, by students.</p>
            </div>
        </footer>
    );
}

export default Footer;