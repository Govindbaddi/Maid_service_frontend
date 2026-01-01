import { useState, useEffect } from "react";

const Profile = () => {
  const storedUser = JSON.parse(localStorage.getItem("user")) || {};
  const storedImage = localStorage.getItem("profileImage");

  const [user, setUser] = useState(storedUser);
  const [edit, setEdit] = useState(false);
  const [image, setImage] = useState(storedImage);

 
  useEffect(() => {
    if (image) {
      localStorage.setItem("profileImage", image);
    }
  }, [image]);

  const saveProfile = () => {
    localStorage.setItem("user", JSON.stringify(user));
    setEdit(false);
    alert("Profile updated successfully ✅");
  };

  const removeImage = () => {
    localStorage.removeItem("profileImage");
    setImage(null);
  };

  return (
    <div className="container d-flex justify-content-center">
      <div className="card shadow-sm p-4" style={{ maxWidth: "500px", width: "100%" }}>
        <h4 className="mb-3 text-center">My Profile</h4>

        
        <div className="text-center mb-3">
          <img alt="Profile"
            src={
              image ||
              "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            }
            width="120"
            height="120"
            className="rounded-circle mb-2 object-fit-cover border"
          />

          {edit && (
            <>
              <input
                type="file"
                className="form-control mb-2"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (!file) return;

                  const reader = new FileReader();
                  reader.onloadend = () => {
                    setImage(reader.result);
                  };
                  reader.readAsDataURL(file);
                }}
              />

              {image && (
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={removeImage}
                >
                  Remove Photo
                </button>
              )}
            </>
          )}
        </div>

     
        <label className="form-label">Name</label>
        <input
          className="form-control mb-3"
          disabled={!edit}
          value={user.name || ""}
          onChange={(e) =>
            setUser({ ...user, name: e.target.value })
          }
        />

        
        <label className="form-label">Email</label>
        <input
          className="form-control mb-3"
          disabled
          value={user.email || ""}
        />

        
        <label className="form-label">Mobile</label>
        <input
          className="form-control mb-3"
          disabled={!edit}
          value={user.mobile || ""}
          onChange={(e) =>
            setUser({ ...user, mobile: e.target.value })
          }
        />

        {!edit ? (
          <button
            className="btn btn-primary w-100"
            onClick={() => setEdit(true)}
          >
            Edit Profile
          </button>
        ) : (
          <button
            className="btn btn-success w-100"
            onClick={saveProfile}
          >
            Save Changes
          </button>
        )}
      </div>
    </div>
  );
};

export default Profile;
