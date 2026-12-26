import "./BookCard.css";
import { Link } from "react-router-dom";
function BookCard(props) {
    return (
        <div className="book-card">
            <div className="book-cover">
                <span>{props.book.title}</span>
            </div>
            <div className="book-info">
                <p className="book-category">
                    {props.book.category}
                </p>
                <h3>{props.book.title}</h3>
                <p className="book-author">
                    By {props.book.author}
                </p>
                <p className="book-condition">
                    Condition: {props.book.condition}
                </p>
                <p className="book-status">
                    {props.book.status}
                </p>

                <Link to={`/books/${props.book.id}`} className="details-btn">
                 View Details
                </Link>
            </div>
        </div>
    );
}

export default BookCard;