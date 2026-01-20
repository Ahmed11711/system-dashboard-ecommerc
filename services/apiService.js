// src/services/apiService.js
import axios from "axios";

const BASE_URL = "https://ecommerc.zayamrock.com/api/v1";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ⭐️ إضافة التوكن
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 🟢 Get All
export const getAll = async (endpoint, params = {}) => {
  const response = await api.get(`/${endpoint}`, { params });
  return response.data;
};

// 🟢 Get One
export const getOne = async (endpoint, id) => {
  const response = await api.get(`/${endpoint}/${id}`);
  return response.data.data;
};

// 🟡 Create
export const createItem = async (endpoint, data) => {
  const isFormData = data instanceof FormData;

  return api.post(`/${endpoint}`, data, isFormData ? {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  } : {});
};

// 🔵 Update (🔥 الصح)
export const updateItem = async (endpoint, id, data) => {
  const isFormData = data instanceof FormData;

  return api.post(`/${endpoint}/${id}`, data, isFormData ? {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  } : {});
};


export const updateItemnew = async (endpoint, id, data) => {
  const isFormData = data instanceof FormData;

  return api.put(`/${endpoint}/${id}`, data, isFormData ? {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  } : {});
};
// 🔴 Delete
export const deleteItem = async (endpoint, id) => {
  return api.delete(`/${endpoint}/${id}`);
};
