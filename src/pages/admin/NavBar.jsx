import { NavLink, Route, Routes, Navigate } from "react-router-dom";
import Home from "./Home";
import UserAccounts from "./UserAccounts";
import MaidAccounts from "./MaidAccounts";
import CreateUser from "./CreateUser";
import CreateMaid from "./CreateMaid";
import ServicesBookings from "./ServicesBookings";
import EditServicesBookings from "./EditServicesBookings";
import "./AdminLayout.css";

const NavBar = () => {
  return (
    <div>
      <div className="nav">
        <h2>Aja's Home Buddy</h2>
        <ul>
          <li>
            <NavLink to="/">
              <button className="btn btn-danger" style={{ marginRight: 30 }}>
                Logout
              </button>
            </NavLink>
          </li>
        </ul>
      </div>

      <div className="container-fluid p-0">
        <div className="row g-0">
          <div className="col-md-2">
            <ol>
              <li>
                <NavLink
                  to="/admin/dashboard"
                  className={({ isActive }) => (isActive ? "active" : "")}
                  end
                >
                  Dashboard
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/admin/user-accounts"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  User Accounts
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/admin/maid-accounts"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  Maid Accounts
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/admin/services-bookings"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  Services & Bookings
                </NavLink>
              </li>
            </ol>
          </div>

          <div className="col-md-10">
            <Routes>
              <Route path="" element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<Home />} />
              <Route path="user-accounts" element={<UserAccounts />} />
              <Route path="maid-accounts" element={<MaidAccounts />} />
              <Route path="create-maid" element={<CreateMaid />} />
              <Route path="create-user" element={<CreateUser />} />
              <Route path="edit-user/:id" element={<CreateUser />} />
              <Route path="edit-maid/:id" element={<CreateMaid />} />
              <Route path="services-bookings" element={<ServicesBookings />} />
              <Route path="view-booking/:id" element={<EditServicesBookings />} />
              <Route path="edit-booking/:id" element={<EditServicesBookings />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
