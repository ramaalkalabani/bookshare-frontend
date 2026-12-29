import { useState } from "react";
import requests from "../data/requests";
import books from "../data/books";
import students from "../data/students";
import "./Requests.css";

function Requests() {
    const studentId = 1;
    const [allRequests, setAllRequests] = useState(requests);
    const [activeTab, setActiveTab] = useState("received");
    const sentRequests = allRequests.filter(request => request.requesterId === studentId);
    const receivedRequests = allRequests.filter(request => {
        const book = books.find(book => book.id === request.bookId);
        return book && book.ownerId === studentId;
    });
    const displayedRequests = activeTab === "received" ? receivedRequests : sentRequests;
    const handleStatusChange = (id, newStatus) => {
        const updatedRequests = allRequests.map(request => {
            if (request.id === id) {
                return {...request, status: newStatus};
            }
            return request;
        });
        setAllRequests(updatedRequests);
    };
    return (
        <div className="requests-page">
            <div className="requests-header">
                <h1>My Requests</h1>
                <p>Manage your incoming and outgoing book requests.</p>
            </div>
            <div className="requests-tabs">
                <button className={activeTab === "received" ? "request-tab active" : "request-tab"}
                    onClick={() => setActiveTab("received")}>
                    Received Requests ({receivedRequests.length})
                </button>
                <button className={activeTab === "sent" ? "request-tab active" : "request-tab"}
                    onClick={() => setActiveTab("sent")}>
                    Sent Requests ({sentRequests.length})
                </button>
            </div>
            {displayedRequests.length === 0 && (
                <p className="requests-empty">No requests found.</p>
            )}
            <div className="requests-list">
                {displayedRequests.map(request => {
                    const book = books.find(book => book.id === request.bookId);
                    const requester = students.find(student => student.id === request.requesterId);
                    if (!book || !requester) {
                        return null;
                    }
                    const owner = students.find(student => student.id === book.ownerId);
                    if (!owner) {
                        return null;
                    }
                    return (
                        <div key={request.id} className="request-card">
                            <div className="request-cover">
                                <span>{book.title}</span>
                            </div>
                            <div className="request-info">
                                <p className="request-category">{book.category}</p>
                                <h3>{book.title}</h3>
                                <p>By {book.author}</p>
                                {activeTab === "received" ? (
                                    <p>Requested by: <strong>{requester.name}</strong></p>
                                ) : (
                                    <p>Book owner: <strong>{owner.name}</strong></p>
                                )}
                                <span className={`request-status ${request.status.toLowerCase()}`}>
                                    {request.status}
                                </span>
                            </div>
                            {activeTab === "received" && request.status === "Pending" && (
                                <div className="request-actions">
                                    <button className="accept-request-btn"
                                        onClick={() => handleStatusChange(request.id, "Accepted")}>
                                        Accept
                                    </button>
                                    <button className="reject-request-btn"
                                        onClick={() => handleStatusChange(request.id, "Rejected")}>
                                        Reject
                                    </button>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
export default Requests;