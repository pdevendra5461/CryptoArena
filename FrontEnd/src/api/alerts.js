import axiosClient from "./axiosClient";

export const alertsApi = {
  getAlerts: async () => {
    const response = await axiosClient.get("/api/alerts/my-alerts");
    return response.data;
  },

  createAlert: async (alert) => {
    const response = await axiosClient.post("/api/alerts", alert);
    return response.data;
  },

  deleteAlert: async (id) => {
    await axiosClient.delete(`/api/alerts/${id}`);
  },
};