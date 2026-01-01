import axios from "axios";

// 🔗 Base URL (change if needed)
const BASE_URL = "http://localhost:5003/bookings";

// ✅ Get all service bookings
export const listBookings = () => {
  return axios.get(BASE_URL);
};

// ✅ Get booking by ID (for View page)
export const getBookingById = (bookingId) => {
  return axios.get(`${BASE_URL}/${bookingId}`);
};

// ✅ Update booking (for Edit page)
export const updateBooking = (bookingId, booking) => {
  return axios.put(`${BASE_URL}/${bookingId}`, booking);
};

// ❌ Delete booking
export const deleteBooking = (bookingId) => {
  return axios.delete(`${BASE_URL}/${bookingId}`);
};
