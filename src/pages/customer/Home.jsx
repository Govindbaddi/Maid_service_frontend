import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import bookingsData from "../data/bookings.json";
 
const statusColors = {
  Confirmed: "success",
  Pending: "warning",
  Completed: "secondary",
  Cancelled: "danger",
  "In Progress": "primary",
};
 
const Home = () => {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();
 
  useEffect(() => {
    setBookings(bookingsData);
  }, []);
 
  return (
    <>
      <Navbar />
      <div className="container-fluid px-4 my-4 my-md-5">
        <div className="row align-items-center mb-4">
          <div className="col-12 col-md-8 mb-3 mb-md-0">
            <h2 className="mb-1">My Bookings</h2>
            <p className="text-muted mb-0">
              Manage and track all your service bookings
            </p>
          </div>
          <div className="col-12 col-md-4 text-md-end">
            <button className="btn btn-success  w-md-auto" onClick={() => navigate('/user/services')}>
              <i className="bi bi-plus-lg me-2"></i>New Booking
            </button>
          </div>
        </div>
 
        <div className="card shadow-sm">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th className="text-nowrap">Title</th>
                    <th className="text-nowrap d-none d-lg-table-cell">Helper</th>
                    <th className="text-nowrap">Date</th>
                    <th className="text-nowrap d-none d-md-table-cell">Time</th>
                    <th className="text-nowrap d-none d-lg-table-cell">Location</th>
                    <th className="text-nowrap">Price</th>
                    <th className="text-nowrap">Status</th>
                    <th className="text-nowrap d-none d-xl-table-cell">Special Requests</th>
                    <th className="text-nowrap">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking) => (
                    <tr key={booking.id}>
                      <td className="fw-semibold">
                        <div>{booking.title}</div>
                        <small className="text-muted d-lg-none">{booking.helper}</small>
                      </td>
                      <td className="d-none d-lg-table-cell">{booking.helper}</td>
                      <td>
                        <i className="bi bi-calendar me-2 text-muted"></i>
                        {booking.date}
                      </td>
                      <td className="d-none d-md-table-cell">
                        <i className="bi bi-clock me-2 text-muted"></i>
                        {booking.time}
                      </td>
                      <td className="d-none d-lg-table-cell">
                        <i className="bi bi-geo-alt me-2 text-muted"></i>
                        {booking.location}
                      </td>
                      <td className="fw-semibold text-success">
                        ₹ {booking.price}
                      </td>
                      <td>
                        <span
                          className={`badge bg-${statusColors[booking.status]}`}
                        >
                          {booking.status}
                        </span>
                      </td>
                      <td className="d-none d-xl-table-cell">
                        <small className="text-muted">{booking.requests}</small>
                      </td>
                      <td>
                        <div className="d-flex gap-1 gap-md-2 flex-wrap">
                          <button className="btn btn-success btn-sm">
                            <span className="d-none d-sm-inline">View</span>
                            <i className="bi bi-eye d-sm-none"></i>
                          </button>
                          {booking.status !== "Completed" && (
                            <>
                              <button className="btn btn-outline-secondary btn-sm" title="Message">
                                <i className="bi bi-chat"></i>
                                <span className="d-none d-xl-inline ms-1">Message</span>
                              </button>
                              <button className="btn btn-outline-success btn-sm" title="Reschedule">
                                <i className="bi bi-calendar-event"></i>
                                <span className="d-none d-xl-inline ms-1">Reschedule</span>
                              </button>
                              <button className="btn btn-danger btn-sm" title="Cancel">
                                <i className="bi bi-x-circle"></i>
                                <span className="d-none d-xl-inline ms-1">Cancel</span>
                              </button>
                            </>
                          )}
                          {booking.status === "Completed" && (
                            <button className="btn btn-success btn-sm">
                              <span className="d-none d-sm-inline">Review</span>
                              <i className="bi bi-star d-sm-none"></i>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
 
export default Home;
 