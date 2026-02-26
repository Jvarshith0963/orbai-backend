const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient({
  log: ['error'], // Only log errors (safe for production)
});

module.exports = prisma;
