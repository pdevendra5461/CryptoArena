import axiosClient from "./axiosClient";

export const authApi = {

  // Login
  login: async (credentials) => {
    try {
      const response = await axiosClient.post("/api/auth/login", credentials);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Register
  register: async (userData) => {
    try {
      const response = await axiosClient.post("/api/auth/register", userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // ================= Forgot Password =================
  forgotPassword: async (email) => {
    try {
      const response = await axiosClient.post("/api/auth/forgot-password", {
        email,
      });

      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // ================= Reset Password =================
  resetPassword: async (data) => {
    try {
      const response = await axiosClient.post(
        "/api/auth/reset-password",
        data
      );

      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Logout
  logout: () => {
    // Remove authentication data
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Remove AI chat history
    localStorage.removeItem("cryptoarena_ai_chat");

    // Remove any other app data if required
    localStorage.removeItem("cryptoarena_notifications");

    return true;
  },


// Current User (implement later if backend provides it)
getCurrentUser: async () => {
  try {
    const response = await axiosClient.get("/api/users/profile");
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
}

};