import api from "./axios";
import { USE_MOCK } from "../../config";

const mockDashboard = {
  totalBookings: 12,
  upcoming: 3,
  completed: 9,
  wallet: 1250,
  recentBookings: [
    {
      service: "Home Cleaning",
      date: "12 Oct 2025",
      status: "Upcoming"
    },
    {
      service: "Pet Care",
      date: "05 Oct 2025",
      status: "Completed"
    }
  ]
};

export const getDashboardData = async () => {
  if (USE_MOCK) {
    return Promise.resolve(mockDashboard);
  }
  const res = await api.get("/user/dashboard");
  return res.data;
};
