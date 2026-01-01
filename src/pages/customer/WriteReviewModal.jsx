import { useState } from "react";
 
export default function WriteReviewModal({ show, onClose, onSubmit }) {
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
 
  if (!show) return null;
 
  const submit = () => {
    if (!name || !service || !rating || !comment) return;
 
    onSubmit({ name, service, rating, comment });
 
    setName("");
    setService("");
    setRating(0);
    setComment("");
    onClose();
  };
 
  return (
    <div className="modal d-block bg-dark bg-opacity-50">
      <div className="modal-dialog">
        <div className="modal-content p-3">
          <h5>Write Review</h5>
 
          <input
            className="form-control mb-2"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
 
          <select
            className="form-select mb-2"
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            <option value="">Select Service</option>
            <option>Home Cleaning</option>
            <option>Cooking</option>
            <option>BabyCare</option>
            <option>PetCare</option>
            <option>Car Services</option>
          </select>
 
          <div className="mb-2">
            {[1,2,3,4,5].map((s)=>(
              <span key={s}
                onClick={()=>setRating(s)}
                style={{
                  fontSize:"24px",
                  cursor:"pointer",
                  color:s<=rating?"#ffc107":"#ccc"
                }}>★</span>
            ))}
          </div>
 
          <textarea
            className="form-control"
            placeholder="Write your review..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
 
          <div className="text-end mt-3">
            <button className="btn btn-secondary me-2" onClick={onClose}>Cancel</button>
            <button className="btn btn-success" onClick={submit}>Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
}