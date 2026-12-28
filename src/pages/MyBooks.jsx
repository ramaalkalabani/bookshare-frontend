import books from "../data/books";
import { Link } from "react-router-dom";
import { useState } from "react";
import "./MyBooks.css";

function MyBooks() {
    const studentId = 1;
    const [myBooks, setMyBooks] = useState(
        books.filter(book => book.ownerId === studentId)
    );
    const handleDelete = (id) => {
        setMyBooks(myBooks.filter(book => book.id !== id));
    };
    return (
        <div className="my-books-page">
            <div className="my-books-header">
                <div>
                    <h1>My Books</h1>
                    <p>Manage your book listings.</p>
                </div>
                <Link to="/books/add" className="add-book-btn">+ Add Book</Link>
            </div>
            {myBooks.length === 0 && (
                <p className="my-books-empty">You have no book listings yet.</p>
            )}
            <div className="my-books-list">
                {myBooks.map(book => (
                    <div key={book.id} className="my-book-card">
                        <div className="my-book-cover">
                            <span>{book.title}</span>
                        </div>
                        <div className="my-book-info">
                            <p className="my-book-category">{book.category}</p>
                            <h3>{book.title}</h3>
                            <p>By {book.author}</p>
                            <p>Condition: {book.condition}</p>
                            <span className="my-book-status">{book.status}</span>
                        </div>
                        <div className="my-book-actions">
                            <Link to={`/books/edit/${book.id}`} className="edit-book-btn">Edit</Link>
                            <button type="button" className="delete-book-btn" onClick={() => handleDelete(book.id)}>
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
export default MyBooks;