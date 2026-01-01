import { useEffect, useState } from "react";
import ReviewCard from "../components/ReviewCard";
import WriteReviewModal from "../components/WriteReviewModal";
 
export default function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [showModal, setShowModal] = useState(false);
 
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("reviews")) || [];
    setReviews(stored);
  }, []);
 
  const addReview = (review) => {
    const updated = [review, ...reviews];
    setReviews(updated);
    localStorage.setItem("reviews", JSON.stringify(updated));
  };
 
  const avg =
    reviews.length === 0
      ? 0
      : (
          reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
        ).toFixed(1);
 
  const countStar = (s) =>
    reviews.filter((r) => r.rating === s).length;
 
  return (
    <div className="container my-4 ">
      <div className="d-flex justify-content-between">
        <h3 className="text-dark">Reviews & Ratings</h3>
        <button className="btn btn-success" onClick={() => setShowModal(true)}>
          Write Review
        </button>
      </div>
 
      {/* ⭐ SUMMARY */}
      <div className="card p-4 my-3">
        <div className="row align-items-center">
          <div className="col-md-3 text-center">
            <h1>{avg}</h1>
            <div className="text-warning fs-4">
              {"★".repeat(Math.round(avg))}
              {"☆".repeat(5 - Math.round(avg))}
            </div>
            <small>{reviews.length} reviews</small>
          </div>
 
          <div className="col-md-9">
            {[5, 4, 3, 2, 1].map((s) => (
              <div key={s} className="d-flex align-items-center mb-2">
                <span className="me-2">{s}★</span>
                <div className="progress flex-grow-1 me-2" style={{ height: "8px" }}>
                  <div
                    className="progress-bar bg-success"
                    style={{
                      width: `${
                        reviews.length ? (countStar(s) / reviews.length) * 100 : 0
                      }%`,
                    }}
                  />
                </div>
                <span>
                  {reviews.length
                    ? Math.round((countStar(s) / reviews.length) * 100)
                    : 0}
                  %
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
 
      {reviews.map((r, i) => (
        <ReviewCard key={i} review={r} />
      ))}
 
      <WriteReviewModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={addReview}
      />
    </div>
  );
}
 