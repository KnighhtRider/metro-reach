import api from "../../services/axios";

export const loginAdminApi = async (credentials) => {
  const response = await api.post("/admin/login", credentials);
  return response.data.data;
};
