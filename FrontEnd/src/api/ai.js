import axiosClient from "./axiosClient";

export const aiApi = {
  askAI: async (prompt) => {
    const response = await axiosClient.post("/api/ai/chat", {
      prompt: prompt,
    });

    return {
      reply: response.data.response,
      timestamp: new Date().toISOString(),
    };
  },
};