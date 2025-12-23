import React from 'react';

export default function BookingCard({ booking }) {
  return <div>{booking?.id || 'Booking'}</div>;
}
