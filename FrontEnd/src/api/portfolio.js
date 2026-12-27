import axiosClient from "./axiosClient";

export const portfolioApi = {

  getPortfolio: async () => {

    const response = await axiosClient.get(
      "/api/portfolios/my-portfolio"
    );

    return response.data;

  },

  updateHolding: async (holdingData) => {

    const response = await axiosClient.post(
      "/api/portfolios/holdings",
      holdingData
    );

    return response.data;

  },

  getHoldings: async () => {

    const response = await axiosClient.get(
        "/api/portfolio-holdings"
    );

    return response.data;

},

};