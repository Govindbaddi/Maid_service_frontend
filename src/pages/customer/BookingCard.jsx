import { useState } from "react";

const statusColors = {
  Confirmed: "success",
  Pending: "warning",
  Completed: "secondary",
  Cancelled: "danger",
  "In Progress": "primary",
};
 
const BookingCard = ({ booking }) => {
  const [show, setShow] = useState(false);

  return (
    <>
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <h5 className="mb-1">{booking.title}</h5>
            <small className="text-muted">with {booking.helper}</small>
          </div>
 
          <span className={`badge bg-${statusColors[booking.status]}`}>
            {booking.status}
          </span>
        </div>
 
        <div className="row mt-3 text-muted small">
          <div className="col-md-3">
            <i className="bi bi-calendar me-2"></i>{booking.date}
          </div>
          <div className="col-md-3">
            <i className="bi bi-clock me-2"></i>{booking.time}
          </div>
          <div className="col-md-4">
            <i className="bi bi-geo-alt me-2"></i>{booking.location}
          </div>
          <div className="col-md-2 fw-semibold text-success">
            ₹ {booking.price}
          </div>
        </div>
 
        <p className="mt-3">
          <strong>Special Requests:</strong> {booking.requests}
        </p>
 
        <div className="d-flex gap-2 flex-wrap">
          <button
            className="btn btn-success btn-sm"
            onClick={() => setShow(true)}
          >
            View Details
          </button>
          {booking.status !== "Completed" && (
            <>
              <button className="btn btn-outline-secondary btn-sm">
                Message
              </button>
              <button className="btn btn-outline-success btn-sm">
                Reschedule
              </button>
              <button className="btn btn-danger btn-sm">Cancel</button>
            </>
          )}
          {booking.status === "Completed" && (
            <button className="btn btn-success btn-sm">
              Leave Review
            </button>
          )}
        </div>
      </div>
    </div>
    {show && (
      <>
        <div
          className="modal fade show"
          style={{ display: "block" }}
          tabIndex={-1}
          role="dialog"
        >
          <div className="modal-dialog modal-lg modal-dialog-centered" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{booking.title} — Details</h5>
                <button type="button" className="btn-close" aria-label="Close" onClick={() => setShow(false)}></button>
              </div>
              <div className="modal-body">
                <p><strong>Helper:</strong> {booking.helper}</p>
                <p><strong>Date:</strong> {booking.date}</p>
                <p><strong>Time:</strong> {booking.time}</p>
                <p><strong>Location:</strong> {booking.location}</p>
                <p>
                  <strong>Status:</strong>{" "}
                  <span className={`badge bg-${statusColors[booking.status]}`}>{booking.status}</span>
                </p>
                <p><strong>Price:</strong> ₹ {booking.price}</p>
                <p><strong>Special Requests:</strong> {booking.requests}</p>
                {booking.notes && <p><strong>Notes:</strong> {booking.notes}</p>}
              </div>
              <div className="modal-footer">
                <button className="btn btn-outline-secondary" onClick={() => setShow(false)}>Close</button>
              </div>
            </div>
          </div>
        </div>
        <div className="modal-backdrop fade show" onClick={() => setShow(false)} />
      </>
    )}
    </>
  );
};
 
export default BookingCard;