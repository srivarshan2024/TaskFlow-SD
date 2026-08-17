import { Request, Response } from 'express';
import * as taskService from '../services/taskService';

export const getTasks = async (_req: Request, res: Response): Promise<void> => {
  try {
    const tasks = await taskService.getAllTasks();
    res.json({ success: true, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch tasks', error });
  }
};

export const getTaskById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const task = await taskService.getTaskById(id);
    if (!task) {
      res.status(404).json({ success: false, message: 'Task not found' });
      return;
    }
    res.json({ success: true, data: task });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch task', error });
  }
};

export const createTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, description, priority } = req.body;
    if (!title || typeof title !== 'string' || !title.trim()) {
      res.status(400).json({ success: false, message: 'Title is required' });
      return;
    }

    const task = await taskService.createTask({
      title: title.trim(),
      description: description ? description.trim() : undefined,
      priority,
    });
    res.status(201).json({ success: true, data: task });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create task', error });
  }
};

export const updateTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, description, priority, status } = req.body;

    const task = await taskService.updateTask(id, {
      title,
      description,
      priority,
      status,
    });
    res.json({ success: true, data: task });
  } catch (error: any) {
    if (error.message === 'Task not found') {
      res.status(404).json({ success: false, message: 'Task not found' });
      return;
    }
    res.status(500).json({ success: false, message: 'Failed to update task', error });
  }
};

export const deleteTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const task = await taskService.deleteTask(id);
    res.json({ success: true, data: task, message: 'Task deleted successfully' });
  } catch (error: any) {
    if (error.message === 'Task not found') {
      res.status(404).json({ success: false, message: 'Task not found' });
      return;
    }
    res.status(500).json({ success: false, message: 'Failed to delete task', error });
  }
};

export const getDashboard = async (_req: Request, res: Response): Promise<void> => {
  try {
    const metrics = await taskService.getDashboardMetrics();
    res.json({ success: true, data: metrics });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch dashboard metrics', error });
  }
};
