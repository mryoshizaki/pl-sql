import prisma from '../config/database.config';

export const getLeaderboard = async (options: {
  limit?: number;
  timeframe?: string;
  userId?: string;
}) => {
  const { limit = 100, userId } = options;

  // Get top users by total score
  const topUsers = await prisma.user.findMany({
    take: limit,
    orderBy: [
      { totalScore: 'desc' },
      { level: 'desc' },
      { createdAt: 'asc' },
    ],
    select: {
      id: true,
      username: true,
      totalScore: true,
      level: true,
      _count: {
        select: {
          challenges: {
            where: { completed: true },
          },
        },
      },
    },
  });

  const leaderboard = topUsers.map((user, index) => ({
    rank: index + 1,
    userId: user.id,
    username: user.username,
    totalScore: user.totalScore,
    challengesCompleted: user._count.challenges,
    level: user.level,
  }));

  // Find user's rank if provided
  let userRank: number | null = null;
  if (userId) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { totalScore: true, level: true },
    });

    if (user) {
      const usersAbove = await prisma.user.count({
        where: {
          OR: [
            { totalScore: { gt: user.totalScore } },
            {
              totalScore: user.totalScore,
              level: { gt: user.level },
            },
            {
              totalScore: user.totalScore,
              level: user.level,
              createdAt: { lt: new Date() },
            },
          ],
        },
      });
      userRank = usersAbove + 1;
    }
  }

  return {
    leaderboard,
    userRank,
  };
};
