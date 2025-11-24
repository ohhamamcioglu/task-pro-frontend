export const API_BASE_URL = 'https://task-backend-project.onrender.com/api';

export const API_ENDPOINTS = {
  // Auth endpoints
  REGISTER: '/auth/register',
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  CURRENT_USER: '/auth/current',
  UPDATE_PROFILE: '/auth/profile',
  
  // Board endpoints
  BOARDS: '/boards',
  BOARD_BY_ID: (id) => `/boards/${id}`,
  
  // Column endpoints
  COLUMNS: '/columns',
  COLUMN_BY_ID: (id) => `/columns/${id}`,
  
  // Card endpoints
  CARDS: '/cards',
  CARD_BY_ID: (id) => `/cards/${id}`,
};
