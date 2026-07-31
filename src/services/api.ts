import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://api.exemplo.com', // URL fictícia para o projeto
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para logs de erro (Boa prática de engenharia)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);