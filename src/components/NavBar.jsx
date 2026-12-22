import { Link } from "react-router-dom";
import "./NavBar.css";

function NavBar() {
    return (
        <nav className="bookshare-navbar">
            <span className="bookshare-logo">
                BookShare<span>.</span>
            </span>
            <div className="bookshare-links">
                <Link to="/">Browse</Link>
                <Link to="/login">Login</Link>
                <Link to="/register" className="register-btn">
                    Register
                </Link>
            </div>
        </nav>
    );
}
export default NavBar;