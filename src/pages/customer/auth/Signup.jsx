import { useState } from "react";
import { mockRegister } from "../../../services/customer/mockAuth";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await mockRegister(form);
      alert("Registration successful! Please login.");
      navigate("/login/customer");
    } catch (error) {
      alert("Registration failed. Please try again.");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card p-4 shadow" style={{ width: "450px" }}>
        <h3 className="text-center mb-3">User Sign Up</h3>

        <form onSubmit={handleSubmit}>
          <input 
            name="name" 
            className="form-control mb-2" 
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <input 
            name="email" 
            type="email"
            className="form-control mb-2" 
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />

          <input 
            name="mobile" 
            type="tel"
            className="form-control mb-2" 
            placeholder="Mobile"
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            required
          />

          <input 
            name="password" 
            type="password" 
            className="form-control mb-3"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />

          <button type="submit" className="btn btn-success w-100">
            Register
          </button>
        </form>

        <p className="text-center mt-3 mb-0">
          Already have an account?{" "}
          <Link to="/login/customer" className="fw-semibold text-decoration-none">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;

       