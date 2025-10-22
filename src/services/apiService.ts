/**
 *
 *
 */

import axios from "axios";
import axiosRetry from "axios-retry";
import { useApiStore } from "@/stores/api.store";

const BASE_URL = "/api";

const API = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // 10s timeout
  headers: {
    "Content-Type": "application/json",
  },
});

axiosRetry(axios, { retries: 3 });

// Request interceptor
API.interceptors.request.use(
  (config) => {
    const apiStore = useApiStore();
    apiStore.setLoading(true);
    apiStore.setStatus("pending");
    apiStore.clearError();

    return config;
  },
  (error) => {
    const apiStore = useApiStore();
    apiStore.setLoading(false);
    apiStore.setStatus("failed");
    apiStore.setError(0, "Request configuration failed");
    return Promise.reject(error);
  }
);

// Response Interceptor
API.interceptors.response.use(
  (response) => {
    const apiStore = useApiStore();
    apiStore.setLoading(false);
    apiStore.setStatus("success");
    return response;
  },
  (error) => {
    const apiStore = useApiStore();
    apiStore.setLoading(false);
    apiStore.setStatus("failed");

    let statusCode = 0;
    let message = "Unknown error";
    if (error.response) {
      const { status, data } = error.response;
      statusCode = status;

      if (status === 401) message = "Unauthorized. Please login again.";
      else if (status === 403) message = "Forbidden. You don’t have access.";
      else if (status >= 500) message = "Server error. Try again later.";
      else message = data?.message || "Request failed.";
    } else if (error.request) {
      message = "No response from server. Check your connection.";
    } else {
      message = error.message;
    }

    apiStore.setError(statusCode, message);
    return Promise.reject(error);
  }
);

export default API;
