import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBookingById } from "../../services/ServicesBookings";

const ViewBooking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState({});

  useEffect(() => {
    getBookingById(id)
      .then((response) => {
        setBooking(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, [id]);

  return (
    <div className="container">
        <div className="row">
      <div className="card col-md-6 offset-md-3 offset-md-3" style={{ marginTop: 20 }}>
        <div className="card-header">
          <h3>View Booking Details</h3>
        </div>

        <div className="card-body">
          <p><b>Booking ID:</b> {booking.id}</p>
          <p><b>User Name:</b> {booking.userName}</p>
          <p><b>Service:</b> {booking.service}</p>
          <p><b>Maid Name:</b> {booking.maidName}</p>
          <p><b>Date & Time:</b> {booking.dateTime}</p>
          <p><b>Price:</b> ₹{booking.price}</p>

          <p>
            <b>Status:</b>{" "}
            <span
              className={
                booking.status === "APPROVED"
                  ? "text-success fw-bold"
                  : booking.status === "REJECTED"
                  ? "text-danger fw-bold"
                  : "text-warning fw-bold"
              }
            >
              {booking.status}
            </span>
          </p>

          <button className="btn btn-secondary" onClick={() => navigate(-1)}>
            Back
          </button>
        </div>
      </div>
      </div>
    </div>
  );
};

export default ViewBooking;
