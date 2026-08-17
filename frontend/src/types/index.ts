export type Priority = 'LOW' | 'MEDIUM' | 'HIGH';
export type Status = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  status: Status;
  createdAt: string;
  updatedAt: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  taskId?: string;
  taskTitle?: string;
  details: string;
  createdAt: string;
}

export interface DashboardMetrics {
  totalTasks: number;
  pending: number;
  inProgress: number;
  completed: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
