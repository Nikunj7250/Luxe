import axios, { AxiosError, AxiosInstance } from 'axios';

const axiosInstance: AxiosInstance = axios.create({
  baseURL: 'https://fakestoreapi.com/',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/* 🔹 Request Interceptor */
axiosInstance.interceptors.request.use(
  config => {
    // attach token here if needed
    // const token = getAuthToken();
    // if (token) config.headers.Authorization = `Bearer ${token}`;

    return config;
  },
  error => Promise.reject(error)
);

/* 🔹 Response Interceptor */
axiosInstance.interceptors.response.use(
  response => response.data,
  (error: AxiosError<any>) => {
    const apiError = {
      message:
        error.response?.data?.message ||
        error.message ||
        'Something went wrong',
      status: error.response?.status,
      data: error.response?.data,
    };

    return Promise.reject(apiError);
  }
);

export default axiosInstance;
