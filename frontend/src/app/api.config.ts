const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);

export const API_BASE_URL = isLocal
  ? 'http://localhost:8080/api'
  : 'https://YOUR-BACKEND-URL.onrender.com/api';
