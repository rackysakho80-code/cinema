import axios from "axios";

// URL du backend NestJS (voir cinéma/src/main.ts -> port 3002)
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:3002",
});

// Ajoute automatiquement le token JWT (s'il existe) à chaque requête
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("cinebook_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Si le token n'est plus valide, on nettoie la session locale
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("cinebook_token");
      localStorage.removeItem("cinebook_user");
    }
    return Promise.reject(error);
  },
);
