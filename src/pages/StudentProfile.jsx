import { useParams, Link } from "react-router-dom";
import students from "../data/students";
import books from "../data/books";
import BookCard from "../components/BookCard";
import "./StudentProfile.css";

function StudentProfile() {
    const {id} = useParams();
    const student = students.find(student => student.id === Number(id));
    if (!student) {
        return <h2>Student not found</h2>;
    }
    const studentBooks = books.filter(book =>
        book.ownerId === student.id && book.status === "Available"
    );
    return (
        <div className="student-profile-page">
            <Link to="/" className="back-link">← Back to Browse</Link>
            <div className="student-profile-header">
                <div className="student-avatar">{student.name[0]}</div>
                <div className="student-information">
                    <h1>{student.name}</h1>
                    <p>{student.major}</p>
                </div>
            </div>
            <section className="student-books">
                <h2>Available Books</h2>
                {studentBooks.length === 0 && (
                    <p className="student-empty">This student has no available books.</p>
                )}
                <div className="student-books-grid">
                    {studentBooks.map(book => (
                        <BookCard key={book.id} book={book} />
                    ))}
                </div>
            </section>
        </div>
    );
}
export default StudentProfile;