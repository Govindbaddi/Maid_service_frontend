import { useState } from "react";
import { mockRegister } from "../api/mockAuth";
import { useNavigate } from "react-router-dom";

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
    await mockRegister(form);
    alert("Registration successful (mock)");
    navigate("/login");
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card p-4 shadow" style={{ width: "450px" }}>
        <h3 className="text-center mb-3">User Sign Up</h3>

        <input name="name" className="form-control mb-2" placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })} />

        <input name="email" className="form-control mb-2" placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })} />

        <input name="mobile" className="form-control mb-2" placeholder="Mobile"
          onChange={(e) => setForm({ ...form, mobile: e.target.value })} />

        <input name="password" type="password" className="form-control mb-3"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })} />

        <button className="btn btn-success w-100" onClick={handleSubmit}>
          Register
        </button>
      </div>
    </div>
  );
};

export default Register;

       