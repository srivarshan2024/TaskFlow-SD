"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getActivityLogs = void 0;
const prisma_1 = require("../config/prisma");
const getActivityLogs = async () => {
    return prisma_1.prisma.activityLog.findMany({
        orderBy: { createdAt: 'desc' },
        take: 100,
    });
};
exports.getActivityLogs = getActivityLogs;
