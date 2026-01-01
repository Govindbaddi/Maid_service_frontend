import api from "./axios";
import { USE_MOCK } from "../../config";

const mockPayments = [
  {
    id: 1,
    bookingId: "BK1023",
    amount: 1299,
    method: "UPI",
    status: "SUCCESS",
    date: "2025-01-12"
  }
];

export const getPayments = async () => {
  if (USE_MOCK) {
    return Promise.resolve(mockPayments);
  }

  const res = await api.get("/user/payments");
  return res.data;
};
