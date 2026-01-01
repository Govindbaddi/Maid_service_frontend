import { useState } from "react";
 
const HelperProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
 
  const [profile, setProfile] = useState({
    name: "Jella Lakshmi",
    phone: "9876543210",
    aadhaar: "123412341234",
    address: "Gachibowli",
    city: "Hyderbad",
    pincode: "500032",
  });
 
  const maskAadhaar = (aadhaar) => {
    return "XXXX-XXXX-" + aadhaar.slice(-4);
  };
 
  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };
 
  const handleSave = () => {
    setIsEditing(false);
    alert("Profile updated successfully");
  };
 
  return (
    <div className="container-fluid p-4">
      {/* PROFILE HEADER */}
      <div className="card shadow-sm mb-4 p-4">
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center">
            <img
              src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
              alt="profile"
              className="rounded-circle border"
              width="90"
              height="90"
            />
            <div className="ms-3">
              <h4 className="mb-1">{profile.name}</h4>
              <span className="badge bg-success mb-1">✔ Verified Helper</span>
              <div className="text-muted">
                ⭐ 4.8 (120 reviews) · 210 jobs completed
              </div>
            </div>
          </div>
 
          <button
            className="btn btn-outline-primary"
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? "Cancel" : "Edit Profile"}
          </button>
        </div>
      </div>
 
      {/* PERSONAL INFORMATION */}
      <div className="card shadow-sm p-4">
        <div className="d-flex justify-content-between mb-3">
          <h5>Personal Information</h5>
          {isEditing && (
            <button className="btn btn-success btn-sm" onClick={handleSave}>
              Save
            </button>
          )}
        </div>
 
        <div className="row g-3">
          {/* Name */}
          <div className="col-md-6">
            <label className="form-label">Full Name</label>
            <input
              className="form-control"
              name="name"
              value={profile.name}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>
 
          {/* Phone */}
          <div className="col-md-6">
            <label className="form-label">Phone Number</label>
            <input
              className="form-control"
              name="phone"
              maxLength="10"
              value={profile.phone}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>
 
          {/* Aadhaar */}
          <div className="col-md-6">
            <label className="form-label">Aadhaar Number</label>
            <input
              className="form-control"
              value={
                isEditing ? profile.aadhaar : maskAadhaar(profile.aadhaar)
              }
              name="aadhaar"
              maxLength="12"
              onChange={handleChange}
              disabled={!isEditing}
            />
            {!isEditing && (
              <small className="text-muted">Aadhaar is masked for security</small>
            )}
          </div>
 
          {/* Address */}
          <div className="col-md-6">
            <label className="form-label">Address</label>
            <input
              className="form-control"
              name="address"
              value={profile.address}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>
 
          {/* City */}
          <div className="col-md-6">
            <label className="form-label">City</label>
            <input
              className="form-control"
              name="city"
              value={profile.city}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>
 
          {/* Pincode */}
          <div className="col-md-6">
            <label className="form-label">Pincode</label>
            <input
              className="form-control"
              name="pincode"
              maxLength="6"
              value={profile.pincode}
              onChange={handleChange}
              disabled={!isEditing}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
 
export default HelperProfile;