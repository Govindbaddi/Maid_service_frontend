import api from "./axios";
import { USE_MOCK } from "../../config";

const mockBookings = [
  {
    id: 1,
    service: "Home Cleaning",
    date: "2025-01-20",
    status: "Upcoming"
  },
  {
    id: 2,
    service: "Pet Care",
    date: "2025-01-10",
    status: "Completed"
  }
];

export const getBookings = async () => {
  if (USE_MOCK) {
    return Promise.resolve(mockBookings);
  }

  const res = await api.get("/user/bookings");
  return res.data;
};
