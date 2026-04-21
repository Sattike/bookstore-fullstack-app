import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:8080/api"
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function getApiErrorMessage(error, fallbackMessage) {
  if (error.code === "ERR_NETWORK") {
    return "Cannot connect to backend. Make sure Spring Boot is running on http://localhost:8080.";
  }

  return error.response?.data?.message || fallbackMessage;
}

export default axiosInstance;
