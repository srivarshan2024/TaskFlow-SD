import { Queue } from 'bullmq';
import { redisConnection } from '../config/redis';

export const TASK_QUEUE_NAME = 'task-events';

export const taskQueue = new Queue(TASK_QUEUE_NAME, {
  connection: redisConnection,
});

export interface TaskEventPayload {
  eventType: 'TASK_CREATED' | 'TASK_UPDATED' | 'TASK_STATUS_CHANGED' | 'TASK_DELETED';
  taskId: string;
  taskTitle: string;
  details: string;
  timestamp: string;
}

export const publishTaskEvent = async (payload: TaskEventPayload): Promise<void> => {
  try {
    await taskQueue.add(payload.eventType, payload, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 1000,
      },
      removeOnComplete: true,
      removeOnFail: false,
    });
  } catch (error) {
    console.error('Failed to publish task event to queue:', error);
  }
};
