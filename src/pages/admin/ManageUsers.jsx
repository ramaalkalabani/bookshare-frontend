import { useState } from "react";
import students from "../../data/students";
import "./Admin.css";

function ManageUsers() {
    const [allStudents, setAllStudents] = useState(students);
    const handleStatusChange = (id, newStatus) => {
        const updatedStudents = allStudents.map(student => {
            if (student.id === id) {
                return {...student, status: newStatus};
            }
            return student;
        });
        setAllStudents(updatedStudents);
    };
    return (
        <div className="admin-page">
            <div className="admin-header">
                <p className="admin-label">ADMIN PANEL</p>
                <h1>Manage Users</h1>
                <p>View and manage registered student accounts.</p>
            </div>
            <div className="admin-table-container">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allStudents.map(student => (
                            <tr key={student.id}>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>
                                    <span className={`admin-status ${student.status.toLowerCase()}`}>
                                        {student.status}
                                    </span>
                                </td>
                                <td>
                                    <button className={student.status === "Active" ? "admin-danger-btn" : "admin-success-btn"}
                                        onClick={() => handleStatusChange(student.id,
                                            student.status === "Active" ? "Banned" : "Active")}>
                                        {student.status === "Active" ? "Ban" : "Unban"}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
export default ManageUsers;