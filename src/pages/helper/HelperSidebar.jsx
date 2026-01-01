import { Link, useNavigate } from "react-router-dom";
 
function HelperSidebar() {
  const navigate = useNavigate();
 
  const handleLogout = () => {
    localStorage.removeItem("helperToken");
    localStorage.removeItem("helperUser");
    navigate("/");
  };
 
  return (
    <div className="sidebar bg-primary text-white d-flex flex-column p-3">
      <h4 className="text-center mb-4">Helper Dashboard</h4>
 
      <Link to="dashboard" className="nav-link text-white mb-2">
        <i className="bi bi-speedometer2 me-2"></i>
        Dashboard
      </Link>
 
      <Link to="bookings" className="nav-link text-white mb-2">
        <i className="bi bi-calendar-check me-2"></i>
        My Bookings
      </Link>
 
      <Link to="earnings" className="nav-link text-white mb-2">
        <i className="bi bi-currency-rupee me-2"></i>
        Earnings
      </Link>
 
      <Link to="profile" className="nav-link text-white mb-3">
        <i className="bi bi-person-circle me-2"></i>
        Profile
      </Link>
 
      {/* Logout Button */}
      <button
        className="btn btn-light mt-auto w-100"
        onClick={handleLogout}
      >
        <i className="bi bi-box-arrow-right me-2"></i>
        Logout
      </button>
    </div>
  );
}
 
export default HelperSidebar;