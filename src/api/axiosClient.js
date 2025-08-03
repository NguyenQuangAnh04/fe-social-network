import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  withCredentials: true,
});

// Request interceptor to add token to headers (if needed)
api.interceptors.request.use(
  (config) => {

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling token refresh

api.interceptors.response.use(
  (res) => res,
  async (err) => {
    const originalRequest = err.config;

    // Check if error response exists and status is 401
    if (
      (err.response &&
        err.response.status === 401 &&
        !originalRequest._retry) &&
      !originalRequest.url.includes("/refresh-token")
    ) {
      originalRequest._retry = true;
      try {
        // Try to refresh token
        await api.post("/refresh-token", {}, {withCredentials: true});
        console.log("Token refreshed successfully");
        // Retry original request
        return api(originalRequest);
      } catch (refreshError) {
        console.error("Failed to refresh token:", refreshError.message);

        // window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(err);
  }
);
export default api;
