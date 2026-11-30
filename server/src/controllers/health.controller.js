import { prisma } from '../lib/prisma.js';

export const getHealth = async (req, res) => {
  await prisma.$queryRaw`SELECT 1`;

  res.json({
    message: 'OK',
    data: {
      status: 'healthy',
      database: 'connected',
      time: new Date().toISOString(),
    },
  });
};