import students from "../data/students";
import { useState } from "react";
import "./Auth.css";
import "./Profile.css";

function Profile() {
    const studentId = 1;
    const student = students.find(student => student.id === studentId);
    const [name, setName] = useState(student.name);
    const [email, setEmail] = useState(student.email);
    const [major, setMajor] = useState(student.major);
    const [error, setError] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        if (name === "" || email === "" || major === "") {
            setError("Please fill in all fields.");
            return;
        }
        setError("");
        const updatedStudent = { id: studentId, name, email, major };
        console.log(updatedStudent);
    };
    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="profile-avatar">{student.name[0]}</div>
                <p className="auth-label">BOOKSHARE COMMUNITY</p>
                <h1>My Profile</h1>
                <p className="auth-description">Manage your personal information.</p>
                <form className="auth-form" onSubmit={handleSubmit}>
                    {error !== "" && <p className="auth-error">{error}</p>}
                    <label htmlFor="name">Full Name</label>
                    <input id="name" type="text" value={name}
                        onChange={e => setName(e.target.value)} />
                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" value={email}
                        onChange={e => setEmail(e.target.value)} />
                    <label htmlFor="major">Major</label>
                    <input id="major" type="text" value={major}
                        onChange={e => setMajor(e.target.value)} />
                    <button className="auth-btn" type="submit">Save Changes</button>
                </form>
            </div>
        </div>
    );
}
export default Profile;