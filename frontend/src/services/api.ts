import axios from 'axios';
import { ApiResponse, Task, ActivityLog, DashboardMetrics, Priority, Status } from '../types';

const API_BASE_URL =
  'https://taskflow-backend-8lh7.onrender.com/api';

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  getDashboard: async (): Promise<DashboardMetrics> => {
    const response = await client.get<ApiResponse<DashboardMetrics>>('/dashboard');
    return response.data.data;
  },

  getTasks: async (): Promise<Task[]> => {
    const response = await client.get<ApiResponse<Task[]>>('/tasks');
    return response.data.data;
  },

  getTaskById: async (id: string): Promise<Task> => {
    const response = await client.get<ApiResponse<Task>>(`/tasks/${id}`);
    return response.data.data;
  },

  createTask: async (data: { title: string; description?: string; priority?: Priority }): Promise<Task> => {
    const response = await client.post<ApiResponse<Task>>('/tasks', data);
    return response.data.data;
  },

  updateTask: async (
    id: string,
    data: { title?: string; description?: string; priority?: Priority; status?: Status }
  ): Promise<Task> => {
    const response = await client.put<ApiResponse<Task>>(`/tasks/${id}`, data);
    return response.data.data;
  },

  deleteTask: async (id: string): Promise<void> => {
    await client.delete<ApiResponse<Task>>(`/tasks/${id}`);
  },

  getLogs: async (): Promise<ActivityLog[]> => {
    const response = await client.get<ApiResponse<ActivityLog[]>>('/logs');
    return response.data.data;
  },
};
