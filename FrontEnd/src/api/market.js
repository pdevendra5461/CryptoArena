import axiosClient from "./axiosClient";
import { GLOBAL_MARKET_STATS } from "../mock/mockData";

export const marketApi = {
	getGlobalStats: async () => {
	  return GLOBAL_MARKET_STATS;
	},

  // ==========================
  // Get All Cryptocurrencies
  // ==========================
  getCoins: async ({ search = "", sortBy = "rank" } = {}) => {

    let response;

    if (search && search.trim() !== "") {
      response = await axiosClient.get(
        `/api/cryptocurrencies/search?keyword=${search}`
      );
    } else {
      response = await axiosClient.get("/api/cryptocurrencies");
    }

    let coins = response.data.map((coin) => ({
      id: coin.id,
      coinGeckoId: coin.coinGeckoId,

      name: coin.name,
      symbol: coin.symbol,

      icon: coin.imageUrl,

      price: coin.currentPrice,

      marketCap: coin.marketCap,

      rank: coin.marketCapRank,

      volume24h: coin.volume24h,

      change24h: coin.priceChange24h,

      sparkline: [],
    }));

    switch (sortBy) {

      case "price":
        coins.sort((a, b) => b.price - a.price);
        break;

      case "change":
        coins.sort((a, b) => b.change24h - a.change24h);
        break;

      case "volume":
        coins.sort((a, b) => b.volume24h - a.volume24h);
        break;

      default:
        coins.sort((a, b) => a.rank - b.rank);
    }

    return coins;
  },

  // ==========================
  // Get Coin By Id
  // ==========================

 	

  // ==========================
  // Get Coin By Symbol
  // ==========================

  getCoinById: async (id) => {

  const response = await axiosClient.get(
    `/api/cryptocurrencies/${id}`
  );

  const coin = response.data;

  return {

    id: coin.id,

    coinGeckoId: coin.coinGeckoId,

    name: coin.name,

    symbol: coin.symbol,

    icon: coin.imageUrl,

    price: coin.currentPrice,

    marketCap: coin.marketCap,

    rank: coin.marketCapRank,

    volume24h: coin.volume24h,

    change24h: coin.priceChange24h,

    high24h: coin.high24h,     // <-- ADD

    low24h: coin.low24h,       // <-- ADD

    sparkline: [],
  };
},

  // ==========================
  // Coin Count
  // ==========================

  getCoinCount: async () => {

    const response = await axiosClient.get(
      "/api/cryptocurrencies/count"
    );

    return response.data;
  },
  // ==========================
  // Get Coin Chart
  // ==========================
  // ==========================
  // Get Coin Chart
  // ==========================
  getCoinChart: async (coinGeckoId, timeframe) => {

    const daysMap = {
      "1h": 1,
      "24h": 1,
      "7d": 7,
      "30d": 30,
      "1y": 365,
    };

    const days = daysMap[timeframe] || 1;

    const response = await axiosClient.get(
      `/api/coingecko/chart/${coinGeckoId}?days=${days}`
    );

    // Reduce points for longer timeframes
    let chart = response.data;

    if (days === 30) {
      chart = chart.filter((_, index) => index % 6 === 0);
    }

    if (days === 365) {
      chart = chart.filter((_, index) => index % 24 === 0);
    }
    if (timeframe === "1h") {

      const oneHourAgo = Date.now() - 60 * 60 * 1000;

      chart = chart.filter(point => point.timestamp >= oneHourAgo);

    }
    return chart.map((point) => {

      const date = new Date(point.timestamp);

      let label;

      switch (timeframe) {

        case "1h":
        case "24h":
          label = date.toLocaleTimeString([], {
            hour: "numeric",
            minute: "2-digit",
          });
          break;

        case "7d":
          label = date.toLocaleDateString([], {
            weekday: "short",
          });
          break;

        case "30d":
          label = date.toLocaleDateString([], {
            month: "short",
            day: "numeric",
          });
          break;

        case "1y":
          label = date.toLocaleDateString([], {
            month: "short",
          });
          break;

        default:
          label = date.toLocaleTimeString([], {
            hour: "numeric",
            minute: "2-digit",
          });
      }

      return {
        time: label,
        date: date.toLocaleString(),
        price: point.price,
      };
    });
  },
};