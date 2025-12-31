import axiosInstance from './axiosInstance';

export const apiHandler = {
  get: <T>(url: string, params?: object, signal?: AbortSignal) =>
    axiosInstance.get<T>(url, { params, signal }),

  post: <T>(url: string, data?: object, signal?: AbortSignal) =>
    axiosInstance.post<T>(url, data, { signal }),

  put: <T>(url: string, data?: object) =>
    axiosInstance.put<T>(url, data),

  delete: <T>(url: string) =>
    axiosInstance.delete<T>(url),
};
