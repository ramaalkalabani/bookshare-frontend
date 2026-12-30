import { Link } from "react-router-dom";
import "./NavBar.css";

function NavBar(props) {
    return (
        <nav className="bookshare-navbar">
            <span className="bookshare-logo">
                BookShare<span>.</span>
            </span>
            {props.role === "admin" ? (
                <div className="bookshare-links">
                    <Link to="/admin/users">Manage Users</Link>
                    <Link to="/admin/books">Manage Books</Link>
                    <Link to="/">Browse</Link>
                    <button className="register-btn">Logout</button>
                </div>
            ) : (
                <div className="bookshare-links">
                    <Link to="/">Browse</Link>
                    <Link to="/login">Login</Link>
                    <Link to="/register" className="register-btn">
                        Register
                    </Link>
                </div>
            )}
        </nav>
    );
}
export default NavBar;