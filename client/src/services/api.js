import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  timeout: 12000,
  headers: { "X-CloudTrack": "1" },
});
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (
      error.response?.status === 401 &&
      !["/auth/login", "/auth/me"].includes(error.config.url)
    )
      window.dispatchEvent(new Event("session-ended"));
    return Promise.reject(
      new Error(
        error.response?.data?.message ||
          "Cannot reach the API. Start the server and check MongoDB.",
      ),
    );
  },
);
export default api;
