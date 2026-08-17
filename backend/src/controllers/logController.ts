import { Request, Response } from 'express';
import * as logService from '../services/logService';

export const getLogs = async (_req: Request, res: Response): Promise<void> => {
  try {
    const logs = await logService.getActivityLogs();
    res.json({ success: true, data: logs });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch activity logs', error });
  }
};
