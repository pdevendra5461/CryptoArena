import axiosClient from './axiosClient';
import { INITIAL_TRADES } from '../mock/mockData';

export const tradingApi = {
  // Execute paper trade order (Buy / Sell)
  executeOrder: async (order) => {

    const endpoint =
      order.type === "SELL"
        ? "/api/transactions/sell"
        : "/api/transactions/buy";

    const payload = {

      cryptocurrencyId: order.coin.id,

      quantity: Number(order.amount),

      transactionType: order.type

    };

    const response = await axiosClient.post(endpoint, payload);

    return response.data;
  },

  // Get paper trade history
  getTradeHistory: async () => {

    const response =
      await axiosClient.get("/api/transactions/history");

    return response.data;

  },
};

