const statusColors = {
  Confirmed: "success",
  Pending: "warning",
  Completed: "secondary",
  Cancelled: "danger",
  "In Progress": "primary",
};
 
const BookingCard = ({ booking }) => {
  return (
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
          <button className="btn btn-success btn-sm">View Details</button>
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
  );
};
 
export default BookingCard;