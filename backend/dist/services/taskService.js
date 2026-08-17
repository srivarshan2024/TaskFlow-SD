"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardMetrics = exports.deleteTask = exports.updateTask = exports.createTask = exports.getTaskById = exports.getAllTasks = void 0;
const client_1 = require("@prisma/client");
const prisma_1 = require("../config/prisma");
const taskQueue_1 = require("../queues/taskQueue");
const getAllTasks = async () => {
    return prisma_1.prisma.task.findMany({
        orderBy: { createdAt: 'desc' },
    });
};
exports.getAllTasks = getAllTasks;
const getTaskById = async (id) => {
    return prisma_1.prisma.task.findUnique({
        where: { id },
    });
};
exports.getTaskById = getTaskById;
const createTask = async (input) => {
    const task = await prisma_1.prisma.task.create({
        data: {
            title: input.title,
            description: input.description,
            priority: input.priority || client_1.Priority.MEDIUM,
            status: client_1.Status.PENDING,
        },
    });
    (0, taskQueue_1.publishTaskEvent)({
        eventType: 'TASK_CREATED',
        taskId: task.id,
        taskTitle: task.title,
        details: `Task "${task.title}" created with ${task.priority} priority`,
        timestamp: new Date().toISOString(),
    });
    return task;
};
exports.createTask = createTask;
const updateTask = async (id, input) => {
    const existingTask = await prisma_1.prisma.task.findUnique({ where: { id } });
    if (!existingTask) {
        throw new Error('Task not found');
    }
    const updatedTask = await prisma_1.prisma.task.update({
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
    (0, taskQueue_1.publishTaskEvent)({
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
exports.updateTask = updateTask;
const deleteTask = async (id) => {
    const existingTask = await prisma_1.prisma.task.findUnique({ where: { id } });
    if (!existingTask) {
        throw new Error('Task not found');
    }
    await prisma_1.prisma.task.delete({ where: { id } });
    (0, taskQueue_1.publishTaskEvent)({
        eventType: 'TASK_DELETED',
        taskId: id,
        taskTitle: existingTask.title,
        details: `Task "${existingTask.title}" was deleted`,
        timestamp: new Date().toISOString(),
    });
    return existingTask;
};
exports.deleteTask = deleteTask;
const getDashboardMetrics = async () => {
    const totalTasks = await prisma_1.prisma.task.count();
    const pending = await prisma_1.prisma.task.count({ where: { status: client_1.Status.PENDING } });
    const inProgress = await prisma_1.prisma.task.count({ where: { status: client_1.Status.IN_PROGRESS } });
    const completed = await prisma_1.prisma.task.count({ where: { status: client_1.Status.COMPLETED } });
    return {
        totalTasks,
        pending,
        inProgress,
        completed,
    };
};
exports.getDashboardMetrics = getDashboardMetrics;
