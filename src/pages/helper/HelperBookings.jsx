import { useState } from "react";
import { Button, Badge } from "react-bootstrap";
 
function HelperBookings() {
  const [bookings, setBookings] = useState([
    {
      id: 1,
      name: "Sai Charan",
      service: "Cleaning",
      status: "Accepted",
      date: "4 Jan 2026",
      time: "11:00 AM - 3:00 PM",
      location: "Hyderabad",
      pincode:"500032",
      amount: 10800,
      rating: 4.9,
      requirements:
        "Post-renovation cleaning needed. Focus on dust and debris removal.",
    },
    {
      id: 2,
      name: "Priya Sharma",
      service: "Laundry",
      status: "Pending",
      date: "3 Jan 2026",
      time: "2:00 PM - 5:00 PM",
      location: "Kukatpally",
      pincode:"500032",
      amount: 6200,
      rating: 4.6,
      requirements:
        "Wash, dry, fold and iron clothes. Around 3 loads.",
    },
    {
      id: 3,
      name: "Anita Verma",
      service: "Child Care",
      status: "Pending",
      date: "2 Jan 2026",
      time: "8:00 AM - 5:00 PM",
      location: "Manikonda",
      pincode:"500032",
      amount: 8500,
      rating: 5.0,
      requirements:
        "Full-day childcare service required.",
    },
  ]);
 
  const updateStatus = (id, newStatus) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, status: newStatus } : b
      )
    );
  };
 
  // Summary counts
  const total = bookings.length;
  const pending = bookings.filter(b => b.status === "Pending").length;
  const accepted = bookings.filter(b => b.status === "Accepted").length;
  const completed = bookings.filter(b => b.status === "Completed").length;
 
  return (
    <div>
      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold">Bookings Management</h3>
          <p className="text-muted mb-0">
            Manage your service bookings and customer requests
          </p>
        </div>
       
      </div>
 
      {/* SUMMARY CARDS */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card shadow-sm p-3">
            <p className="text-muted mb-1">Total Bookings</p>
            <h3>{total}</h3>
          </div>
        </div>
 
        <div className="col-md-3">
          <div className="card shadow-sm p-3">
            <p className="text-muted mb-1">Pending</p>
            <h3>{pending}</h3>
          </div>
        </div>
 
        <div className="col-md-3">
          <div className="card shadow-sm p-3">
            <p className="text-muted mb-1">Accepted</p>
            <h3>{accepted}</h3>
          </div>
        </div>
 
        <div className="col-md-3">
          <div className="card shadow-sm p-3">
            <p className="text-muted mb-1">Completed</p>
            <h3>{completed}</h3>
          </div>
        </div>
      </div>
 
      {/* ALL BOOKINGS */}
      <h5 className="mb-3">All Bookings ({total})</h5>
 
      {bookings.map((booking) => (
        <div key={booking.id} className="card shadow-sm mb-4 p-3">
          <div className="d-flex justify-content-between">
            <div>
              <h5 className="mb-1">{booking.name}</h5>
              <p className="text-muted mb-1">
                ⭐ {booking.rating} • {booking.service}
              </p>
 
              <p className="mb-1">
                📅 {booking.date} | ⏰ {booking.time}
              </p>
 
              <p className="mb-1">📍 {booking.location}</p>
              <p className="mb-1">📍 {booking.pincode}</p>
 
              <p className="fw-bold">
                ₹ {booking.amount.toLocaleString("en-IN")}
              </p>
 
              <Badge
                bg={
                  booking.status === "Accepted"
                    ? "success"
                    : booking.status === "Rejected"
                    ? "danger"
                    : "warning"
                }
              >
                {booking.status}
              </Badge>
 
              <div className="bg-light rounded p-2 mt-3">
                <strong>Special Requirements:</strong>
                <p className="mb-0">{booking.requirements}</p>
              </div>
            </div>
 
            {/* ACTION BUTTONS */}
            <div className="d-flex flex-column gap-2">
              {booking.status === "Pending" && (
                <>
                  <Button
                    variant="success"
                    onClick={() =>
                      updateStatus(booking.id, "Accepted")
                    }
                  >
                    ✔ Accept
                  </Button>
 
                  <Button
                    variant="danger"
                    onClick={() =>
                      updateStatus(booking.id, "Rejected")
                    }
                  >
                    ✖ Reject
                  </Button>
                </>
              )}
 
              <Button variant="outline-secondary">
                👁 Details
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
 
export default HelperBookings;