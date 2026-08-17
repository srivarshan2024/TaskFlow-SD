import { prisma } from '../config/prisma';

export const getActivityLogs = async () => {
  return prisma.activityLog.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100,
  });
};
