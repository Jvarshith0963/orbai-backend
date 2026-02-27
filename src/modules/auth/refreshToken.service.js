import prisma from '../../config/prisma.js';

// Create Refresh Token
export const createRefreshToken = async (token, userId, expiresAt) => {
  return prisma.refreshToken.create({
    data: {
      token,
      userId,
      expiresAt,
    },
  });
};

// Find Refresh Token
export const findRefreshToken = async (token) => {
  return prisma.refreshToken.findUnique({
    where: { token },
    include: { user: true },
  });
};

// Delete Refresh Token
export const deleteRefreshToken = async (token) => {
  return prisma.refreshToken.delete({
    where: { token },
  });
};
