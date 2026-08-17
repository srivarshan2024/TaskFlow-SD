import { Worker, Job } from 'bullmq';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

const redisConnection = {
  host: process.env.REDIS_HOST,
  port: Number(process.env.REDIS_PORT) || 6379,
  password: process.env.REDIS_PASSWORD,
  tls: {},
};
export interface TaskEventPayload {
  eventType: string;
  taskId: string;
  taskTitle: string;
  details: string;
  timestamp: string;
}

const simulateNotification = async (payload: TaskEventPayload): Promise<void> => {
  console.log(`[NOTIFICATION SIMULATOR] Event: ${payload.eventType} | Task: "${payload.taskTitle}" (ID: ${payload.taskId})`);
  console.log(`[NOTIFICATION SIMULATOR] Details: ${payload.details}`);
};

const processJob = async (job: Job<TaskEventPayload>): Promise<void> => {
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

const worker = new Worker('task-events', processJob, {
  connection: redisConnection,
});

worker.on('completed', (job: Job) => {
  console.log(`[WORKER STATUS] Job ${job.id} completed successfully.`);
});

worker.on('failed', (job: Job | undefined, err: Error) => {
  console.error(`[WORKER ERROR] Job ${job?.id} failed with error:`, err);
});

console.log('[WORKER SYSTEM] Background worker service started and listening for queue events...');
