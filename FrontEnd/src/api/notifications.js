import axiosClient from "./axiosClient";

export const notificationsApi = {
  // Get notifications
  getNotifications: async () => {
    const response = await axiosClient.get("/api/notifications");
    return response.data;
  },

  // Mark one notification as read
  markAsRead: async (notificationId) => {
    const response = await axiosClient.put(
      `/api/notifications/${notificationId}/read`
    );
    return response.data;
  },

  // Mark all notifications as read
  markAllAsRead: async () => {
    const response = await axiosClient.put(
      "/api/notifications/read-all"
    );
    return response.data;
  },

  // Delete notification
  deleteNotification: async (notificationId) => {
    const response = await axiosClient.delete(
      `/api/notifications/${notificationId}`
    );
    return response.data;
  },
};