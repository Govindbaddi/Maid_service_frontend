import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
 
const MaidSignup = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    aadhaar: "",
    address: "",
    pincode: "",
    charges: "",
    experience: "",
  });
 
  const [skills, setSkills] = useState([""]);
  const [photo, setPhoto] = useState(null);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
 
  // handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
 
  // skills handlers
  const handleSkillChange = (index, value) => {
    const updatedSkills = [...skills];
    updatedSkills[index] = value;
    setSkills(updatedSkills);
  };
 
  const addSkill = () => {
    setSkills([...skills, ""]);
  };
 
  const removeSkill = (index) => {
    const updatedSkills = skills.filter((_, i) => i !== index);
    setSkills(updatedSkills);
  };
 
  // validation
  const validate = () => {
    let err = {};
 
    if (form.phone.length !== 10) {
      err.phone = "Mobile number must be 10 digits";
    }
 
    if (form.pincode.length !== 6) {
      err.pincode = "Pincode must be 6 digits";
    }
 
    if (form.aadhaar.length !== 12) {
      err.aadhaar = "Aadhaar must be 12 digits";
    }
 
    setErrors(err);
    return Object.keys(err).length === 0;
  };
 
  // submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
 
    const signupData = {
      ...form,
      skills,
      photo,
    };
 
    console.log("Signup Data:", signupData);
    // TODO: Implement actual API call
    localStorage.setItem("helperSignupData", JSON.stringify(signupData));
    alert("Maid account created successfully ✅");
    navigate("/login/helper");
  };
 
  return (
    <div className="container mt-5">
      <div className="card shadow col-md-6 mx-auto">
        <div className="card-header text-center">
          <h4>Create Maid Account</h4>
        </div>
 
        <div className="card-body">
          <form onSubmit={handleSubmit}>
 
            {/* Profile Photo */}
            <div className="text-center mb-3">
              <img
                src={
                  photo
                    ? URL.createObjectURL(photo)
                    : "https://cdn-icons-png.flaticon.com/512/847/847969.png"
                }
                alt="profile"
                className="rounded-circle mb-2"
                width="100"
                height="100"
              />
              <input
                type="file"
                className="form-control"
                onChange={(e) => setPhoto(e.target.files[0])}
              />
              <small className="text-muted">Upload profile photo</small>
            </div>
 
            {/* Name */}
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                className="form-control"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
 
            {/* Phone */}
            <div className="mb-3">
              <label className="form-label">Mobile Number</label>
              <input
                type="tel"
                className="form-control"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
              />
              {errors.phone && (
                <small className="text-danger">{errors.phone}</small>
              )}
            </div>
 
            {/* Aadhaar */}
            <div className="mb-3">
              <label className="form-label">Aadhaar Number</label>
              <input
                type="tel"
                className="form-control"
                name="aadhaar"
                value={form.aadhaar}
                onChange={handleChange}
                required
              />
              {errors.aadhaar && (
                <small className="text-danger">{errors.aadhaar}</small>
              )}
            </div>
 
            {/* Address */}
            <div className="mb-3">
              <label className="form-label">Address</label>
              <textarea
                className="form-control"
                name="address"
                value={form.address}
                onChange={handleChange}
              />
            </div>
 
            {/* Pincode */}
            <div className="mb-3">
              <label className="form-label">Pincode</label>
              <input
                type="tel"
                className="form-control"
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
                required
              />
              {errors.pincode && (
                <small className="text-danger">{errors.pincode}</small>
              )}
            </div>
 
            {/* Skills (Dynamic) */}
            <div className="mb-3">
              <label className="form-label">Skills</label>
 
              {skills.map((skill, index) => (
                <div className="d-flex gap-2 mb-2" key={index}>
                  <input
                    className="form-control"
                    placeholder="Eg: Cleaning, Cooking"
                    value={skill}
                    onChange={(e) =>
                      handleSkillChange(index, e.target.value)
                    }
                  />
 
                  {skills.length > 1 && (
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={() => removeSkill(index)}
                    >
                      −
                    </button>
                  )}
                </div>
              ))}
 
              <button
                type="button"
                className="btn btn-outline-primary btn-sm"
                onClick={addSkill}
              >
                + Add Skill
              </button>
            </div>
 
            {/* Charges */}
            <div className="mb-3">
              <label className="form-label">Charges (₹)</label>
              <input
                type="tel"
                className="form-control"
                name="charges"
                value={form.charges}
                onChange={handleChange}
              />
            </div>
 
            {/* Experience */}
            <div className="mb-3">
              <label className="form-label">Experience (Years)</label>
              <input
                type="number"
                className="form-control"
                name="experience"
                value={form.experience}
                onChange={handleChange}
                min={0}
              />
            </div>
 
            <button type="submit" className="btn btn-success w-100">
              Create Account
            </button>

          </form>

          <div className="card-footer text-center">
            <p className="mb-0">
              Already have an account? <Link to="/login/helper">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
 
export default MaidSignup;