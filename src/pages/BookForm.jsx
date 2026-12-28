import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import books from "../data/books";
import "./Auth.css";
import "./BookForm.css";

function BookForm() {
    const { id } = useParams();
    const book = books.find(book => book.id === Number(id));
    const [title, setTitle] = useState(book ? book.title : "");
    const [author, setAuthor] = useState(book ? book.author : "");
    const [category, setCategory] = useState(book ? book.category : "");
    const [condition, setCondition] = useState(book ? book.condition : "");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title === "" || author === "" || category === "" || condition === "") {
            setError("Please fill in all fields.");
            return;
        }
        setError("");
        if (book) {
            const updatedBook = { id: book.id, title, author, category, condition };
            console.log("Updated book:", updatedBook);
        } else {
            const newBook = { title, author, category, condition };
            console.log("New book:", newBook);
        }
    };

    if (id !== undefined && !book) {
        return <h2>Book not found</h2>;
    }

    return (
        <div className="auth-page">
            <div className="auth-card book-form-card">
                <Link to="/my-books" className="book-form-back">← Back to My Books</Link>
                <p className="auth-label">BOOKSHARE COMMUNITY</p>
                <h1>{book ? "Edit Book" : "Add Book"}</h1>
                <p className="auth-description">
                    {book ? "Update your book listing." : "Give a book a new home."}
                </p>
                <form className="auth-form" onSubmit={handleSubmit}>
                    {error !== "" && <p className="auth-error">{error}</p>}
                    <label htmlFor="title">Book Title</label>
                    <input id="title" type="text" placeholder="Enter book title"
                        value={title} onChange={e => setTitle(e.target.value)} />
                    <label htmlFor="author">Author</label>
                    <input id="author" type="text" placeholder="Enter author's name"
                        value={author} onChange={e => setAuthor(e.target.value)} />
                    <label htmlFor="category">Category</label>
                    <select id="category" value={category} onChange={e => setCategory(e.target.value)}>
                        <option value="">Select Category</option>
                        <option value="Computer Science">Computer Science</option>
                        <option value="Business">Business</option>
                    </select>
                    <label htmlFor="condition">Condition</label>
                    <select id="condition" value={condition} onChange={e => setCondition(e.target.value)}>
                        <option value="">Select Condition</option>
                        <option value="Like New">Like New</option>
                        <option value="Good">Good</option>
                        <option value="Fair">Fair</option>
                    </select>
                    <button className="auth-btn" type="submit">
                        {book ? "Save Changes" : "Add Book"}
                    </button>
                </form>
            </div>
        </div>
    );
}
export default BookForm;