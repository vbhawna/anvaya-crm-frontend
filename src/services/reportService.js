import api from "./api";

// Get lead counts grouped by status
export const getLeadStatusReport = async () => {
  const response = await api.get("/reports/lead-by-status");

  return response.data;
};

// Get pipeline report
export const getPipelineReport = async () => {
  const response = await api.get("/reports/pipeline");

  return response.data;
};
