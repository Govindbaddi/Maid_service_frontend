import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./Home";
import UserAccounts from "./UserAccounts";
import MaidAccounts from "./MaidAccounts";
import CreateUser from "./CreateUser";
import CreateMaid from "./CreateMaid";
import ServicesBookings from "./ServicesBookings";
import ViewBooking from "./EditServicesBookings";
import EditServicesBookings from "./EditServicesBookings";
import AdminLogin from "./AdminLogin";


const NavBar = () => {
  return (
    <div>
      <BrowserRouter>
        <div className="admin-nav">
          <h2>Aja's Home Buddy</h2>
          <ul>
            
                <li><Link to="/home"><button className="btn btn-danger" style={{ marginRight: 30 }}>
                Logout
              </button></Link></li>

              {/* <button className="btn btn-danger" style={{ marginRight: 30 }}>
                Logout
              </button> */}
            
          </ul>
        </div>
        
        <div className="container-fluid p-0">

          <div className="row g-0">
            <div className="col-md-2 admin-sidebar">
                <ol>
                    <li><Link to="/dashboard">Dashboard</Link></li>
                    <li><Link to="/user-accounts">User Accounts</Link></li>
                    <li><Link to="/maid-accounts">Maid Accounts</Link></li>
                    <li><Link to="/services-bookings">Services & Bookings</Link></li>
                </ol>
            </div>

          <div className="col-md-10 admin-content">
            <Routes>
              <Route path="/dashboard" element={<Home/>} />
              <Route path="/user-accounts" element={<UserAccounts />} />
              <Route path="/maid-accounts" element={<MaidAccounts />} />
              <Route path="/create-maid" element={<CreateMaid />} />
              <Route path="/create-user" element={<CreateUser/>}/>
              <Route path="/edit-user/:id" element={<CreateUser/>}/>
              <Route path="/edit-maid/:id" element={<CreateMaid/>}/>
              <Route path="/services-bookings" element={<ServicesBookings/>}/>
              <Route path="/view-booking/:id" element={<ViewBooking/>}/>
              <Route path="/edit-booking/:id" element={<EditServicesBookings/>}/>
              <Route path="/admin-login" element={<AdminLogin/>}/>
              <Route path="/" element={<AdminLogin/>}/>
            </Routes>
          </div>
        </div>
        </div>
       
      </BrowserRouter>
    </div>
  );
};

export default NavBar;


