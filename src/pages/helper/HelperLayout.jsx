import HelperSidebar from "./HelperSidebar";
import HelperDashboard from "./HelperDashboard";
import HelperBookings from "./HelperBookings";
import HelperEarnings from "./HelperEarnings";
import HelperProfile from "./HelperProfile";

import { Routes, Route } from "react-router-dom";

const HelperLayout = () => {
  return (
    <div className="d-flex min-vh-100">
      <div className="flex-shrink-0">
        <HelperSidebar />
      </div>

      <div className="flex-grow-1 d-flex flex-column">
        <div
          className="flex-grow-1 p-4"
          style={{ backgroundColor: "#f8f9fa" }}
        >
          <Routes>
            <Route path="dashboard" element={<HelperDashboard />} />
            <Route path="bookings" element={<HelperBookings />} />
            <Route path="earnings" element={<HelperEarnings />} />
            <Route path="profile" element={<HelperProfile />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default HelperLayout;

