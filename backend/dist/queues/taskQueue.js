"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.publishTaskEvent = exports.taskQueue = exports.TASK_QUEUE_NAME = void 0;
const bullmq_1 = require("bullmq");
const redis_1 = require("../config/redis");
exports.TASK_QUEUE_NAME = 'task-events';
exports.taskQueue = new bullmq_1.Queue(exports.TASK_QUEUE_NAME, {
    connection: redis_1.redisConnection,
});
const publishTaskEvent = async (payload) => {
    try {
        await exports.taskQueue.add(payload.eventType, payload, {
            attempts: 3,
            backoff: {
                type: 'exponential',
                delay: 1000,
            },
            removeOnComplete: true,
            removeOnFail: false,
        });
    }
    catch (error) {
        console.error('Failed to publish task event to queue:', error);
    }
};
exports.publishTaskEvent = publishTaskEvent;
