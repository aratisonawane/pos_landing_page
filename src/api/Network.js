import axios from "axios";

// export const BASE_URL = "http://localhost:4005/";
export const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://api.posdashboard.dataspantechnologies.com/";

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
});

apiClient.interceptors.request.use(
  (config) => {
    const userToken = localStorage.getItem("userToken");

    if (userToken) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${userToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
    }

    return Promise.reject(error);
  },
);

const getErrorMessage = (error) => {
  if (!error.response) {
    if (error.code === "ECONNABORTED") {
      return "Request timeout. Please check your internet connection and try again.";
    }
    return "Network error. Please check your internet connection.";
  }

  const status = error.response.status;
  const data = error.response.data;

  if (data?.message) {
    return data.message;
  }

  switch (status) {
    case 400:
      return "Invalid request. Please check your input.";
    case 401:
      return "Session expired. Please login again.";
    case 403:
      return "You don't have permission to perform this action.";
    case 404:
      return "The requested resource was not found.";
    case 409:
      return "This action conflicts with existing data.";
    case 422:
      return "Validation failed. Please check your input.";
    case 429:
      return "Too many requests. Please try again later.";
    case 500:
      return "Server error. Please try again later.";
    case 503:
      return "Service temporarily unavailable. Please try again later.";
    default:
      return "Something went wrong. Please try again.";
  }
};

export const Network = async (method, endpoint, data = null, config = {}) => {
  try {
    const isFormData = data instanceof FormData;

    const response = await apiClient({
      method: method.toLowerCase(),
      url: endpoint,
      data,
      headers: {
        ...(isFormData ? {} : { "Content-Type": "application/json" }),
        ...config.headers,
      },
      ...config,
    });

    return response.data;
  } catch (error) {
    return {
      data: error?.response?.data || null,

      error: import.meta.env.VITE_ENV === "development" ? error : undefined,
    };
  }
};
