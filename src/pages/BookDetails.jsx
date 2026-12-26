import { useParams, Link } from "react-router-dom";
import books from "../data/books";
import students from "../data/students";
import "./BookDetails.css";

function BookDetails() {
    const { id } = useParams();
    const book = books.find(book => book.id === Number(id));

    if (!book) {
        return <h2>Book not found</h2>;
    }

    const owner = students.find(student => student.id === book.ownerId);

    return (
        <div className="book-details-page">
            <Link to="/" className="back-link">← Back to Browse</Link>
            <div className="book-details-container">
                <div className="details-cover">
                    <div className="details-cover-content">
                        <p>UNIVERSITY BOOKS</p>
                        <h2>{book.title}</h2>
                        <span>{book.author}</span>
                    </div>
                </div>
                <div className="details-info">
                    <p className="details-category">{book.category}</p>
                    <h1>{book.title}</h1>
                    <p className="details-author">By {book.author}</p>
                    <span className="details-status">{book.status}</span>
                    <div className="details-properties">
                        <div>
                            <p>Condition</p>
                            <h4>{book.condition}</h4>
                        </div>
                        <div>
                            <p>Price</p>
                            <h4 className="details-price">Free</h4>
                        </div>
                    </div>
                    {owner && (
                        <div className="owner-section">
                            <p className="owner-label">POSTED BY</p>
                            <div className="owner-information">
                                <div className="owner-avatar">{owner.name[0]}</div>
                                <div>
                                    <h4>{owner.name}</h4>
                                    <p>{owner.major}</p>
                                    <Link to={`/students/${owner.id}`} className="owner-profile-link">
                                        View Profile
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                    <button className="request-book-btn">Request Book</button>
                    <p className="request-note">
                        <Link to="/login">Log in</Link> to request this book.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default BookDetails;