import "./Home.css";
import heroBooks from "../assets/hero-books.avif";
import BookCard from "../components/BookCard";
import { useState } from "react";

function Home() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const books = [
        {
            id: 1,
            title: "Introduction to Java",
            author: "Daniel Liang",
            category: "Computer Science",
            condition: "Good",
            status: "Available"
        },
        {
            id: 2,
            title: "Database System Concepts",
            author: "Abraham Silberschatz",
            category: "Computer Science",
            condition: "Like New",
            status: "Available"
        },
        {
            id: 3,
            title: "Principles of Marketing",
            author: "Philip Kotler",
            category: "Business",
            condition: "Good",
            status: "Available"
        }
    ];

        const filteredBooks = books.filter(book =>
            book.title.toLowerCase().includes(search.toLowerCase()) &&
            (category === "All" || book.category === category)
        );

    return (
        <div className="home-page">
            <section className="hero-section">
                <div className="hero-content">
                    <p className="hero-label">
                        SHARE KNOWLEDGE. INSPIRE CHANGE.
                    </p>
                    <h1>
                        Every book deserves a
                        <span> second chapter.</span>
                    </h1>
                    <p className="hero-description">
                        Discover free university books shared by
                        students, for students. Give your old
                        books a new home.
                    </p>
                    <a href="#available-books" className="hero-btn">
                        Explore Books
                    </a>
                </div>

                <div className="hero-image">
                    <img src={heroBooks} alt="A collection of books" />
                </div>
            </section>

            <section className="benefits-section">
                <div className="benefit">
                    <h3>01.</h3>
                    <h4>Discover Books</h4>
                    <p>Find books for your next semester.</p>
                </div>

                <div className="benefit">
                    <h3>02.</h3>
                    <h4>Completely Free</h4>
                    <p>Share knowledge without spending money.</p>
                </div>

                <div className="benefit">
                    <h3>03.</h3>
                    <h4>Student Community</h4>
                    <p>Connect with and support other students.</p>
                </div>
            </section>

            <section id="available-books">
                <h2>Find your next read</h2>

                <input
                    type="text"
                    placeholder="Search for a book..."
                    className="search-input"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
                <select
                    className="category-select"
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                >
                    <option value="All">All Categories</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Business">Business</option>
                </select>

               {filteredBooks.length === 0 && (
                <div className="no-results">
                    <h3>No books found</h3>
                    <p>Try a different search or select another category.</p>
                </div>
            )}

            <div className="books-grid">
                {filteredBooks.map(book => (
                    <BookCard key={book.id} book={book} />
                ))}
            </div>
            </section>
        </div>
    );
}

export default Home;