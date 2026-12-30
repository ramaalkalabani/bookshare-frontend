import { useState } from "react";
import { Link } from "react-router-dom";
import books from "../../data/books";
import students from "../../data/students";
import "./Admin.css";

function ManageBooks() {
    const [allBooks, setAllBooks] = useState(books);
    const handleRemove = (id) => {
        setAllBooks(allBooks.filter(book => book.id !== id));
    };
    return (
        <div className="admin-page">
            <div className="admin-header">
                <p className="admin-label">ADMIN PANEL</p>
                <h1>Manage Books</h1>
                <p>View and manage book listings on BookShare.</p>
            </div>
            <div className="admin-table-container">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Owner</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allBooks.map(book => {
                            const owner = students.find(student => student.id === book.ownerId);
                            return (
                                <tr key={book.id}>
                                    <td>{book.title}</td>
                                    <td>{owner ? owner.name : "Unknown"}</td>
                                    <td>
                                        <span className={`admin-status ${book.status.toLowerCase()}`}>
                                            {book.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="admin-actions">
                                            <Link to={`/books/${book.id}`} className="admin-view-btn">
                                                View
                                            </Link>
                                            <button className="admin-danger-btn"
                                                onClick={() => handleRemove(book.id)}>
                                                Remove
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                {allBooks.length === 0 && (
                    <p className="admin-empty">No books found.</p>
                )}
            </div>
        </div>
    );
}
export default ManageBooks;