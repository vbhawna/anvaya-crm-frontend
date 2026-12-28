import api from "./api";

// Get all leads with optional query parameters
export const getLeads = async (params = {}) => {
  const response = await api.get("/leads", {
    params,
  });

  return response.data;
};
