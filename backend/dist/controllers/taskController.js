"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboard = exports.deleteTask = exports.updateTask = exports.createTask = exports.getTaskById = exports.getTasks = void 0;
const taskService = __importStar(require("../services/taskService"));
const getTasks = async (_req, res) => {
    try {
        const tasks = await taskService.getAllTasks();
        res.json({ success: true, data: tasks });
    }
    catch (error) {
        res.status(500).json({ success: false, message: 'Failed to fetch tasks', error });
    }
};
exports.getTasks = getTasks;
const getTaskById = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await taskService.getTaskById(id);
        if (!task) {
            res.status(404).json({ success: false, message: 'Task not found' });
            return;
        }
        res.json({ success: true, data: task });
    }
    catch (error) {
        res.status(500).json({ success: false, message: 'Failed to fetch task', error });
    }
};
exports.getTaskById = getTaskById;
const createTask = async (req, res) => {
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
    }
    catch (error) {
        res.status(500).json({ success: false, message: 'Failed to create task', error });
    }
};
exports.createTask = createTask;
const updateTask = async (req, res) => {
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
    }
    catch (error) {
        if (error.message === 'Task not found') {
            res.status(404).json({ success: false, message: 'Task not found' });
            return;
        }
        res.status(500).json({ success: false, message: 'Failed to update task', error });
    }
};
exports.updateTask = updateTask;
const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await taskService.deleteTask(id);
        res.json({ success: true, data: task, message: 'Task deleted successfully' });
    }
    catch (error) {
        if (error.message === 'Task not found') {
            res.status(404).json({ success: false, message: 'Task not found' });
            return;
        }
        res.status(500).json({ success: false, message: 'Failed to delete task', error });
    }
};
exports.deleteTask = deleteTask;
const getDashboard = async (_req, res) => {
    try {
        const metrics = await taskService.getDashboardMetrics();
        res.json({ success: true, data: metrics });
    }
    catch (error) {
        res.status(500).json({ success: false, message: 'Failed to fetch dashboard metrics', error });
    }
};
exports.getDashboard = getDashboard;
