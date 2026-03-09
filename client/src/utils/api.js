import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Quiz APIs
export const quizAPI = {
  create: (quizData) => apiClient.post('/quizzes', quizData),
  getAll: () => apiClient.get('/quizzes'),
  getById: (id) => apiClient.get(`/quizzes/${id}`),
  update: (id, quizData) => apiClient.put(`/quizzes/${id}`, quizData),
  delete: (id) => apiClient.delete(`/quizzes/${id}`),
};

// Game APIs
export const gameAPI = {
  startGame: (quizId, hostId) => apiClient.post('/games/start', { quizId, hostId }),
  getByCode: (gameCode) => apiClient.get(`/games/code/${gameCode}`),
  getById: (id) => apiClient.get(`/games/${id}`),
  endGame: (id) => apiClient.post(`/games/${id}/end`),
};

export default apiClient;
