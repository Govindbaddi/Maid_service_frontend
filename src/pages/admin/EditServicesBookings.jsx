import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getBookingById,
  updateBooking,
} from "../../services/ServicesBookings";

const EditServicesBooking = () => {
  const [userName, setUserName] = useState("");
  const [service, setService] = useState("");
  const [maidName, setMaidName] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState("");

  const navigate = useNavigate();
  const { id } = useParams();

  // 🔹 UPDATE ONLY
  function updateBookingHandler(e) {
    e.preventDefault();

    const booking = {
      userName,
      service,
      maidName,
      dateTime,
      price,
      status,
    };

    updateBooking(id, booking)
      .then(() => {
        navigate("/services-bookings");
      })
      .catch((error) => {
        console.error(error);
      });
  }

  // 🔹 FETCH BOOKING BY ID
  useEffect(() => {
    getBookingById(id)
      .then((response) => {
        setUserName(response.data.userName);
        setService(response.data.service);
        setMaidName(response.data.maidName);
        setDateTime(response.data.dateTime);
        setPrice(response.data.price);
        setStatus(response.data.status);
      })
      .catch((error) => {
        console.error(error);
      });
  }, [id]);

  function pageTitle() {
    return <h2>Update Service Booking</h2>;
  }

  return (
    <div className="container">
      <div className="row">
        <div className="card col-md-6 offset-md-3 offset-md-3">
          <div className="card-header">{pageTitle()}</div>

          <div className="card-body">
            <form>
              <div className="form-group mb-3">
                <label className="form-label">User Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                />
              </div>

              <div className="form-group mb-3">
                <label className="form-label">Service</label>
                <input
                  type="text"
                  className="form-control"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                />
              </div>

              <div className="form-group mb-3">
                <label className="form-label">Maid Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={maidName}
                  onChange={(e) => setMaidName(e.target.value)}
                />
              </div>

              <div className="form-group mb-3">
                <label className="form-label">Date & Time</label>
                <input
                  type="datetime-local"
                  className="form-control"
                  value={dateTime}
                  onChange={(e) => setDateTime(e.target.value)}
                />
              </div>

              <div className="form-group mb-3">
                <label className="form-label">Price</label>
                <input
                  type="number"
                  className="form-control"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>

              <div className="form-group mb-3">
                <label className="form-label">Status</label>
                <select
                  className="form-control"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="PENDING">Pending</option>
                  <option value="APPROVED">Approved</option>
                  <option value="REJECTED">Rejected</option>
                </select>
              </div>

              <div className="form-group mb-3">
                <button
                  className="btn btn-success"
                  onClick={updateBookingHandler}
                >
                  Update
                </button>
                <button
                  type="button"
                  className="btn btn-secondary ms-2"
                  onClick={() => navigate(-1)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditServicesBooking;
