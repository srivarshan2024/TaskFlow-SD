import { Priority, Status } from '@prisma/client';
import { prisma } from '../config/prisma';
import { publishTaskEvent } from '../queues/taskQueue';

export interface CreateTaskInput {
  title: string;
  description?: string;
  priority?: Priority;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  priority?: Priority;
  status?: Status;
}

export const getAllTasks = async () => {
  return prisma.task.findMany({
    orderBy: { createdAt: 'desc' },
  });
};

export const getTaskById = async (id: string) => {
  return prisma.task.findUnique({
    where: { id },
  });
};

export const createTask = async (input: CreateTaskInput) => {
  const task = await prisma.task.create({
    data: {
      title: input.title,
      description: input.description,
      priority: input.priority || Priority.MEDIUM,
      status: Status.PENDING,
    },
  });

  publishTaskEvent({
    eventType: 'TASK_CREATED',
    taskId: task.id,
    taskTitle: task.title,
    details: `Task "${task.title}" created with ${task.priority} priority`,
    timestamp: new Date().toISOString(),
  });

  return task;
};

export const updateTask = async (id: string, input: UpdateTaskInput) => {
  const existingTask = await prisma.task.findUnique({ where: { id } });
  if (!existingTask) {
    throw new Error('Task not found');
  }

  const updatedTask = await prisma.task.update({
    where: { id },
    data: {
      ...(input.title !== undefined && { title: input.title }),
      ...(input.description !== undefined && { description: input.description }),
      ...(input.priority !== undefined && { priority: input.priority }),
      ...(input.status !== undefined && { status: input.status }),
    },
  });

  const isStatusChanged = input.status && input.status !== existingTask.status;
  const eventType = isStatusChanged ? 'TASK_STATUS_CHANGED' : 'TASK_UPDATED';

  publishTaskEvent({
    eventType,
    taskId: updatedTask.id,
    taskTitle: updatedTask.title,
    details: isStatusChanged
      ? `Task "${updatedTask.title}" status changed from ${existingTask.status} to ${updatedTask.status}`
      : `Task "${updatedTask.title}" updated`,
    timestamp: new Date().toISOString(),
  });

  return updatedTask;
};

export const deleteTask = async (id: string) => {
  const existingTask = await prisma.task.findUnique({ where: { id } });
  if (!existingTask) {
    throw new Error('Task not found');
  }

  await prisma.task.delete({ where: { id } });

  publishTaskEvent({
    eventType: 'TASK_DELETED',
    taskId: id,
    taskTitle: existingTask.title,
    details: `Task "${existingTask.title}" was deleted`,
    timestamp: new Date().toISOString(),
  });

  return existingTask;
};

export const getDashboardMetrics = async () => {
  const totalTasks = await prisma.task.count();
  const pending = await prisma.task.count({ where: { status: Status.PENDING } });
  const inProgress = await prisma.task.count({ where: { status: Status.IN_PROGRESS } });
  const completed = await prisma.task.count({ where: { status: Status.COMPLETED } });

  return {
    totalTasks,
    pending,
    inProgress,
    completed,
  };
};
