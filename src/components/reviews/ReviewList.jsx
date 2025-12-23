import React from 'react';

export default function ReviewList({ reviews = [] }) {
  return (
    <div>
      {reviews.map((r) => (
        <div key={r.id}>{r.text}</div>
      ))}
    </div>
  );
}
