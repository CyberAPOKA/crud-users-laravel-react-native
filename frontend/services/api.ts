import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const api = axios.create({
  baseURL: "http://127.0.0.1:9999/api",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// Helper function to get storage item
async function getStorageItem(key: string): Promise<string | null> {
  try {
    return await AsyncStorage.getItem(key);
  } catch (error) {
    // Fallback to localStorage for web
    if (typeof window !== "undefined" && window.localStorage) {
      return window.localStorage.getItem(key);
    }
    return null;
  }
}

// Helper function to set storage item
async function setStorageItem(key: string, value: string): Promise<void> {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (error) {
    // Fallback to localStorage for web
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(key, value);
    }
  }
}

// Helper function to remove storage item
async function removeStorageItem(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    // Fallback to localStorage for web
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.removeItem(key);
    }
  }
}

// Export storage helpers
export const storage = {
  getItem: getStorageItem,
  setItem: setStorageItem,
  removeItem: removeStorageItem,
};

// Add token to requests after login
api.interceptors.request.use(async (config) => {
  const token = await getStorageItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API calls
export const authApi = {
  register: (data: {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
    birth_date?: string;
    role?: "admin" | "user";
  }) => api.post("/register", data),

  login: (data: { email: string; password: string }) =>
    api.post("/login", data),

  logout: () => api.post("/logout"),

  me: () => api.get("/me"),

  forgotPassword: (data: { email: string }) =>
    api.post("/forgot-password", data),

  resetPassword: (data: {
    token: string;
    email: string;
    password: string;
    password_confirmation: string;
  }) => api.post("/reset-password", data),
};

// User API calls
export const userApi = {
  list: (page = 1, perPage = 10) =>
    api.get(`/users?page=${page}&per_page=${perPage}`),

  show: (id: number) => api.get(`/users/${id}`),

  create: (data: {
    name: string;
    email: string;
    password: string;
    birth_date?: string;
    role?: "admin" | "user";
    observation?: string;
  }) => api.post("/users", data),

  update: (
    id: number,
    data: {
      name?: string;
      email?: string;
      password?: string;
      birth_date?: string;
      role?: "admin" | "user";
      observation?: string;
    }
  ) => api.put(`/users/${id}`, data),

  delete: (id: number) => api.delete(`/users/${id}`),
};
