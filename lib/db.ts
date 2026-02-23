import { PrismaClient } from '@prisma/client';

let prisma: PrismaClient;

if (process.env.NODE_ENV === 'production') {
  prisma = new PrismaClient();
} else {
  if (!prisma) {
    prisma = new PrismaClient();
  }
  prisma.$use(async (params, next) => {
    if (params.model === 'User' && params.action === 'findUnique') {
      // Add logging or other development-only logic here
    }
    return next(params);
  });
}

export default prisma;