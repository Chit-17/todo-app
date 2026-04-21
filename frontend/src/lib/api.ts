import axios from 'axios';
import type { AuthResponse, Todo } from '@/types';
import { clearAuth, getToken } from './auth';

const apiBaseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: apiBaseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearAuth();
    }

    return Promise.reject(error);
  }
);

type TodoFilter = {
  status?: 'all' | 'completed' | 'pending';
  search?: string;
  sortBy?: string;
};

export const register = async (payload: { name: string; email: string; password: string }) => {
  const { data } = await api.post<AuthResponse>('/auth/register', payload);
  return data;
};

export const login = async (payload: { email: string; password: string }) => {
  const { data } = await api.post<AuthResponse>('/auth/login', payload);
  return data;
};

export const fetchTodos = async (filters: TodoFilter) => {
  const { data } = await api.get<Todo[]>('/todos', { params: filters });
  return data;
};

export const createTodo = async (payload: Partial<Todo>) => {
  const { data } = await api.post<Todo>('/todos', payload);
  return data;
};

export const updateTodo = async (id: string, payload: Partial<Todo>) => {
  const { data } = await api.put<Todo>(`/todos/${id}`, payload);
  return data;
};

export const toggleTodo = async (id: string) => {
  const { data } = await api.put<Todo>(`/todos/${id}`);
  return data;
};

export const deleteTodo = async (id: string) => {
  await api.delete(`/todos/${id}`);
};
