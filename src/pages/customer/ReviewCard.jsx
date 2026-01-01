export default function ReviewCard({ review }) {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <h6>{review.name} – {review.service}</h6>
        <div className="text-warning">
          {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
        </div>
        <p>{review.comment}</p>
      </div>
    </div>
  );
}