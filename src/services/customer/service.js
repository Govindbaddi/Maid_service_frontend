import api from "./axios";
import { USE_MOCK } from "../../config";

const mockServices = [
  { id: 1, name: "Home Cleaning", price: 999 },
  { id: 2, name: "Pet Care", price: 499 }
];

export const getServices = async () => {
  if (USE_MOCK) {
    return Promise.resolve(mockServices);
  }

  const res = await api.get("/services");
  return res.data;
};
