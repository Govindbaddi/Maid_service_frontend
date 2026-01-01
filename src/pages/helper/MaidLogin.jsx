import { useState } from "react";
 
const MaidLogin = () => {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
 
  const handleLogin = (e) => {
    e.preventDefault();
 
    console.log("Login Data:", { phone, password });
    alert("Login Successful 🎉");
  };
 
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="card col-md-5 offset-md-3 shadow">
          <div className="card-header bg-dark text-white text-center">
            <h4>Helper Login</h4>
          </div>
 
          <div className="card-body">
            <form onSubmit={handleLogin}>
              {/* Phone */}
              <div className="mb-3">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="Enter phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
 
              {/* Password */}
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
 
              <button className="btn btn-primary w-100">
                Login
              </button>
            </form>
          </div>
 
          <div className="card-footer text-center">
            New user? <a href="/signup">Create account</a>
          </div>
        </div>
      </div>
    </div>
  );
};
 
export default MaidLogin;