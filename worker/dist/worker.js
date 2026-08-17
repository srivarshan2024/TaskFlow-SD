"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bullmq_1 = require("bullmq");
const client_1 = require("@prisma/client");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const prisma = new client_1.PrismaClient();
const redisConnection = {
    host: process.env.REDIS_HOST || 'localhost',
    port: Number(process.env.REDIS_PORT) || 6379,
};
const simulateNotification = async (payload) => {
    console.log(`[NOTIFICATION SIMULATOR] Event: ${payload.eventType} | Task: "${payload.taskTitle}" (ID: ${payload.taskId})`);
    console.log(`[NOTIFICATION SIMULATOR] Details: ${payload.details}`);
};
const processJob = async (job) => {
    const { eventType, taskId, taskTitle, details } = job.data;
    console.log(`[WORKER] Processing Job ID: ${job.id} | Name: ${job.name} | Event: ${eventType}`);
    await prisma.activityLog.create({
        data: {
            action: eventType,
            taskId,
            taskTitle,
            details,
        },
    });
    await simulateNotification(job.data);
    console.log(`[WORKER] Successfully processed job ${job.id} and recorded activity log.`);
};
const worker = new bullmq_1.Worker('task-events', processJob, {
    connection: redisConnection,
});
worker.on('completed', (job) => {
    console.log(`[WORKER STATUS] Job ${job.id} completed successfully.`);
});
worker.on('failed', (job, err) => {
    console.error(`[WORKER ERROR] Job ${job?.id} failed with error:`, err);
});
console.log('[WORKER SYSTEM] Background worker service started and listening for queue events...');
