import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL || "http://localhost:3000",
});

export const executeCode = async (language, sourceCode, stdin = "") => {
  const resp = await apiClient.post("/api/execute", {
    language,
    sourceCode,
    stdin,
  });

  return resp.data;
};

export const getLanguages = async () => {
  const resp = await apiClient.get("/api/runtimes");

  return resp.data;
};
