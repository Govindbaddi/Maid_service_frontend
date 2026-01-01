import { useNavigate } from "react-router-dom";
import { useState } from "react";
 
const HelperDashboard = () => {
  const navigate = useNavigate();
 
  const [bookings, setBookings] = useState([
    {
      id: 1,
      name: "Sita Devi",
      service: "House Cleaning",
      date: "29 Dec 2025",
      time: "10:00 AM - 1:00 PM",
      address: "456 Lakshmi Nagar, Manikonda",
      pincode: "500032",
      amount: 850,
      status: "Pending",
    },
    {
      id: 2,
      name: "Anil Kumar",
      service: "Cooking",
      date: "30 Dec 2025",
      time: "2:00 PM - 5:00 PM",
      address: "789 Green Park, Kukatpally",
      pincode: "507115",
      amount: 1200,
      status: "Confirmed",
    },
  ]);
 
  const updateStatus = (id, newStatus) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, status: newStatus } : b
      )
    );
  };
 
  return (
    <div className="container-fluid p-4">
 
      {/* Header */}
      <h4 className="fw-bold mb-1">
        Welcome Back, Lakshmi 👋
      </h4>
      <p className="text-muted mb-4">
        Here's what's happening with your services today
      </p>
 
      {/* Quick Actions */}
      <h5 className="fw-semibold mb-3">Quick Actions</h5>
      <div className="row g-3 mb-4">
        <div className="col-md-3 col-6">
          <div className="card text-center p-3 shadow-sm">
            <i className="bi bi-calendar-check fs-3 text-primary"></i>
            <p className="mt-2 mb-1 fw-semibold">My Bookings</p>
            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => navigate("/bookings")}
            >
              View
            </button>
          </div>
        </div>
 
        <div className="col-md-3 col-6">
          <div className="card text-center p-3 shadow-sm">
            <i className="bi bi-currency-rupee fs-3 text-success"></i>
            <p className="mt-2 mb-1 fw-semibold">Earnings</p>
            <button
              className="btn btn-outline-success btn-sm"
              onClick={() => navigate("/earnings")}
            >
              Check
            </button>
          </div>
        </div>
 
        <div className="col-md-3 col-6">
          <div className="card text-center p-3 shadow-sm">
            <i className="bi bi-person fs-3 text-dark"></i>
            <p className="mt-2 mb-1 fw-semibold">My Profile</p>
            <button
              className="btn btn-outline-dark btn-sm"
              onClick={() => navigate("/profile")}
            >
              Edit
            </button>
          </div>
        </div>
 
        <div className="col-md-3 col-6">
          <div className="card text-center p-3 shadow-sm">
            <i className="bi bi-headset fs-3 text-warning"></i>
            <p className="mt-2 mb-1 fw-semibold">Support</p>
            <button className="btn btn-outline-warning btn-sm">
              Contact
            </button>
          </div>
        </div>
      </div>
 
      {/* Stats */}
      <div className="row g-3 mb-4">
        <div className="col-md-3 col-6">
          <div className="card p-3 shadow-sm">
            <small className="text-muted">Today's Earnings</small>
            <h5 className="fw-bold mt-1">₹1450</h5>
          </div>
        </div>
 
        <div className="col-md-3 col-6">
          <div className="card p-3 shadow-sm">
            <small className="text-muted">Upcoming Bookings</small>
            <h5 className="fw-bold mt-1">{bookings.length}</h5>
          </div>
        </div>
 
        <div className="col-md-3 col-6">
          <div className="card p-3 shadow-sm">
            <small className="text-muted">Current Rating</small>
            <h5 className="fw-bold mt-1">⭐ 4.9</h5>
          </div>
        </div>
 
        <div className="col-md-3 col-6">
          <div className="card p-3 shadow-sm">
            <small className="text-muted">Hours This Week</small>
            <h5 className="fw-bold mt-1">28</h5>
          </div>
        </div>
      </div>
 
      {/* Upcoming Bookings */}
      <h5 className="fw-semibold mb-3">Upcoming Bookings</h5>
 
      {bookings.map((b) => (
        <div key={b.id} className="card p-3 mb-3 shadow-sm">
          <div className="d-flex justify-content-between align-items-start flex-wrap">
            <div>
              <h6 className="fw-bold mb-1">{b.name}</h6>
              <p className="mb-1 text-muted">{b.service}</p>
              <small>📅 {b.date} | ⏰ {b.time}</small><br />
              <small>📍 {b.address}</small><br />
              <small>📮 {b.pincode}</small><br />
              <strong className="text-success">₹{b.amount}</strong>
            </div>
 
            <div className="mt-2">
              {b.status === "Pending" && (
                <>
                  <button
                    className="btn btn-success btn-sm me-2"
                    onClick={() => updateStatus(b.id, "Accepted")}
                  >
                    ✓ Accept
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => updateStatus(b.id, "Rejected")}
                  >
                    ✕ Reject
                  </button>
                </>
              )}
 
              {b.status !== "Pending" && (
                <span
                  className={`badge ${
                    b.status === "Accepted"
                      ? "bg-success"
                      : "bg-danger"
                  }`}
                >
                  {b.status}
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
 
export default HelperDashboard;