import axiosClient from "./axiosClient";

export const watchlistApi = {
  // Get user's watchlist
  getWatchlist: async () => {
    const response = await axiosClient.get("/api/watchlist/my-watchlist");
    return response.data;
  },

  // Add coin
  addToWatchlist: async (cryptocurrencyId) => {
    const response = await axiosClient.post("/api/watchlist", {
      cryptocurrencyId,
    });

    return response.data;
  },

  // Remove coin
  removeFromWatchlist: async (cryptocurrencyId) => {
    const response = await axiosClient.delete(
      `/api/watchlist/${cryptocurrencyId}`
    );

    return response.data;
  },
};