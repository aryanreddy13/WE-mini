const API_URL = 'http://localhost:5000/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

export const apiCall = async (endpoint, options = {}) => {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      ...getAuthHeaders(),
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
};

export const apiGet = (endpoint) => apiCall(endpoint, { method: 'GET' });
export const apiPost = (endpoint, body) => apiCall(endpoint, { method: 'POST', body: JSON.stringify(body) });
export const apiPut = (endpoint, body) => apiCall(endpoint, { method: 'PUT', body: JSON.stringify(body) });
export const apiDelete = (endpoint) => apiCall(endpoint, { method: 'DELETE' });
