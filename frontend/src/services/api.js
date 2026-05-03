// FinTrack API service layer
// All API calls go through this file — keeps pages clean and auth automatic.
// BASE_URL uses a relative path — Vite proxies /api/* → http://localhost:5000/api/* in dev.

const BASE_URL = '/api';

// ── Helpers ──────────────────────────────────────────────────────────────────

const getToken = () => localStorage.getItem('token');

const authHeaders = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${getToken()}`,
});

const handleResponse = async (res) => {
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Something went wrong.');
  return data;
};

// ── Auth ─────────────────────────────────────────────────────────────────────

export const registerUser = async (name, email, password) => {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password }),
  });
  return handleResponse(res);
};

export const loginUser = async (email, password) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return handleResponse(res);
};

export const updateProfile = async (data) => {
  const res = await fetch(`${BASE_URL}/auth/profile`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse(res);
};

// ── Transactions ──────────────────────────────────────────────────────────────

export const getTransactions = async () => {
  const res = await fetch(`${BASE_URL}/transactions`, { headers: authHeaders() });
  return handleResponse(res);
};

export const addTransaction = async (data) => {
  const res = await fetch(`${BASE_URL}/transactions`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse(res);
};

export const deleteTransaction = async (id) => {
  const res = await fetch(`${BASE_URL}/transactions/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  return handleResponse(res);
};

// ── Budgets ───────────────────────────────────────────────────────────────────

export const getBudgets = async () => {
  const res = await fetch(`${BASE_URL}/budgets`, { headers: authHeaders() });
  return handleResponse(res);
};

export const addBudget = async (data) => {
  const res = await fetch(`${BASE_URL}/budgets`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse(res);
};

export const updateBudget = async (id, data) => {
  const res = await fetch(`${BASE_URL}/budgets/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse(res);
};

export const deleteBudget = async (id) => {
  const res = await fetch(`${BASE_URL}/budgets/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  return handleResponse(res);
};

// ── Goals ─────────────────────────────────────────────────────────────────────

export const getGoals = async () => {
  const res = await fetch(`${BASE_URL}/goals`, { headers: authHeaders() });
  return handleResponse(res);
};

export const addGoal = async (data) => {
  const res = await fetch(`${BASE_URL}/goals`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse(res);
};

export const updateGoal = async (id, data) => {
  const res = await fetch(`${BASE_URL}/goals/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse(res);
};

export const deleteGoal = async (id) => {
  const res = await fetch(`${BASE_URL}/goals/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  return handleResponse(res);
};
