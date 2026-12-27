import React, { createContext, useContext } from "react";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { watchlistApi } from "../api/watchlist";

const WatchlistContext = createContext(null);

export const WatchlistProvider = ({ children }) => {
  const queryClient = useQueryClient();

  // Load watchlist from backend
  const { data: watchlist = [], isLoading } = useQuery({
    queryKey: ["watchlist"],
    queryFn: watchlistApi.getWatchlist,
  });

  // Add coin
  const addMutation = useMutation({
    mutationFn: watchlistApi.addToWatchlist,
    onSuccess: () => {
      queryClient.invalidateQueries(["watchlist"]);
    },
  });

  // Remove coin
  const removeMutation = useMutation({
    mutationFn: watchlistApi.removeFromWatchlist,
    onSuccess: () => {
      queryClient.invalidateQueries(["watchlist"]);
    },
  });

  const toggleWatchlist = (cryptocurrencyId) => {

    const exists = watchlist.some(
        item => item.cryptocurrencyId === cryptocurrencyId
    );

    if (exists) {
        removeMutation.mutate(cryptocurrencyId);
    } else {
        addMutation.mutate(cryptocurrencyId);
    }
};

  const isBookmarked = (coinId) => {
    return watchlist.some(
      (item) => item.cryptocurrencyId === coinId
    );
  };

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        isLoading,
        toggleWatchlist,
        isBookmarked,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
};

export const useWatchlist = () => {
  const context = useContext(WatchlistContext);

  if (!context) {
    throw new Error(
      "useWatchlist must be used within WatchlistProvider"
    );
  }

  return context;
};