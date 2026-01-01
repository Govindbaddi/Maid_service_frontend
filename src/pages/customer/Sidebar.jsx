import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <div className="sidebar bg-dark text-white p-3">

      
      <div className="text-center mb-4 sidebar-brand">
        <h5 className="fw-bold mb-0">Aja's Home Buddy</h5>
        <small className="text-muted">User Panel</small>
      </div>

      
      <nav className="nav flex-column gap-1">

        <NavLink
          to="/user/dashboard"
          end
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <i className="bi bi-speedometer2"></i>
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/user/services"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <i className="bi bi-tools"></i>
          <span>Services</span>
        </NavLink>

        <NavLink
          to="/user/bookings"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <i className="bi bi-calendar-check"></i>
          <span>My Bookings</span>
        </NavLink>

        <NavLink
          to="/user/payments"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <i className="bi bi-credit-card"></i>
          <span>Payments</span>
        </NavLink>

        <NavLink
          to="/user/profile"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <i className="bi bi-person"></i>
          <span>Profile</span>
        </NavLink>

      </nav>
    </div>
  );
};

export default Sidebar;
