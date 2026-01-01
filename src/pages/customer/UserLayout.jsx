import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";
import MyBookings from "./MyBookings";
import Services from "./Services";
import Profile from "./Profile";
import Payments from "./Payments";

import { Outlet, Routes, Route } from "react-router-dom";
import UserDashboard from "./UserDashboard";


const UserLayout = () => {
  return (
    <div className="d-flex min-vh-100">

      <div className="flex-shrink-0">
        <Sidebar />
      </div>

     
      <div className="flex-grow-1 d-flex flex-column">

       
        <Navbar />

       
        <div
          className="flex-grow-1 p-4"
          style={{ backgroundColor: "#f8f9fa" }}
        >
          <Routes>
            <Route path="dashboard" element={<UserDashboard></UserDashboard>} />
            <Route path="bookings" element={<MyBookings />} />
            <Route path="services" element={<Services />} />
            <Route path="payments" element={<Payments />} />
            <Route path="profile" element={<Profile />} />
          </Routes>
        </div>

      </div>
    </div>
  );
};

export default UserLayout;
