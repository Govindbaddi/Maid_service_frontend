import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const image = localStorage.getItem("profileImage");

  const [open, setOpen] = useState(false);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-light bg-white shadow-sm px-4">
      <span className="navbar-brand fw-bold">
        
        Welcome, <span className="text-primary">{user?.name}</span> 👋
      </span>

      <div className="d-flex align-items-center gap-3 position-relative">

        
        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={() => {
            document.body.classList.toggle("dark-mode");
            localStorage.setItem(
              "theme",
              document.body.classList.contains("dark-mode")
                ? "dark"
                : "light"
            );
          }}
        >
          🌙
        </button>

       
        <div className="position-relative">
          <button
            type="button"
            className="btn btn-light p-1"
            onClick={() => setOpen(!open)}
          >
            <img
              src={
                image ||
                "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              }
              width="36"
              height="36"
              className="rounded-circle"
              style={{ objectFit: "cover" }}
              alt="profile"
            />
          </button>

          {open && (
            <div
              className="dropdown-menu show dropdown-menu-end mt-2"
              style={{ right: 0 }}
            >
              <button
                className="dropdown-item"
                onClick={() => {
                  setOpen(false);
                  navigate("/user/profile");
                }}
              >
                👤 My Profile
              </button>

              <button
                className="dropdown-item text-danger"
                onClick={logout}
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
