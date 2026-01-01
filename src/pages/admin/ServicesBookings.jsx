// const ServicesBookings = () =>{
//     return(
//         <div className="container">
//             <div className="row">
//                 <div className="card">
//                     <div className="card-header">
//                          <h1>Services And Bookings</h1>
//                     </div>
//                     <div className="card-body">
//                         <table className="table table-striped table-bordered">
//                             <thead>
//                                 <tr>
//                                     <th>Booking Id</th>
//                                     <th>User Name</th>
//                                     <th>Service</th>
//                                     <th>Maid Name</th>
//                                     <th>Date & Time</th>
//                                     <th>Price</th>
//                                     <th>Status</th>
//                                     <th>Actions</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {
                                    
//                                 }
//                             </tbody>
//                         </table>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }


// export default ServicesBookings


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Table, Button, Badge } from "react-bootstrap";
import "./ServicesBookings.css";
import { listBookings } from "../../services/ServicesBookings";


const ServicesBookings = () => {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getAllBookings();
  }, []);

  function getAllBookings() {
    listBookings()
      .then((response) => {
        setBookings(response.data); // status comes from backend
      })
      .catch((error) => {
        console.error(error);
      });
  }

  function viewBooking(id) {
    navigate(`/view-booking/${id}`);
  }

  function editBooking(id) {
    navigate(`/edit-booking/${id}`);
  }

  return (
    <div className="container">
      <div className="card" style={{ marginTop: 20 }}>
        <div className="card-header">
          <h3>Services And Bookings</h3>
        </div>

        <div className="card-body">
          <Table striped bordered hover responsive="sm" size="sm" className="services-table">
            <thead>
              <tr>
                <th>Booking Id</th>
                <th>User Name</th>
                <th>Service</th>
                <th>Maid Name</th>
                <th>Date & Time</th>
                <th>Price</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id}>
                  <td data-label="booking id">{booking.id}</td>
                  <td data-label="user name">{booking.userName}</td>
                  <td data-label="service">{booking.service}</td>
                  <td data-label="maid name">{booking.maidName}</td>
                  <td data-label="date & time">{booking.dateTime}</td>
                  <td data-label="price">{booking.price}</td>

                  {/* STATUS (Backend Controlled) */}
                  <td>
                    {booking.status === "APPROVED" && (
                      <Badge bg="success" pill>Approved</Badge>
                    )}
                    {booking.status === "REJECTED" && (
                      <Badge bg="danger" pill>Rejected</Badge>
                    )}
                    {booking.status === "PENDING" && (
                      <Badge bg="warning" text="dark" pill>Pending</Badge>
                    )}
                  </td>

                  {/* ACTIONS */}
                  <td>
                    <Button
                      variant="info"
                      size="sm"
                      className="me-2"
                      onClick={() => editBooking(booking.id)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => viewBooking(booking.id)}
                    >
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default ServicesBookings;
