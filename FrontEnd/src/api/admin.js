import axiosClient from "./axiosClient";

export const adminApi = {
  // Dashboard statistics
  getAdminStats: async () => {
    const response = await axiosClient.get("/api/admin/dashboard");
    return response.data;
  },

  // Get all users
  getUsers: async () => {
    const response = await axiosClient.get("/api/admin/users");
    return response.data;
  },

  // Get single user
  getUserById: async (userId) => {
    const response = await axiosClient.get(`/api/admin/users/${userId}`);
    return response.data;
  },

  // Update user (role/status/etc.)
  updateUserStatus: async (userId, data) => {
    const response = await axiosClient.put(
      `/api/admin/users/${userId}`,
      data
    );

    return response.data;
  },

  // Delete user
  deleteUser: async (userId) => {
    const response = await axiosClient.delete(
      `/api/admin/users/${userId}`
    );

    return response.data;
  },
};