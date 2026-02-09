import prisma from '../config/database.config';

export const getUserProgress = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      challenges: {
        where: { completed: true },
        include: {
          challenge: {
            select: {
              id: true,
              title: true,
              points: true,
            },
          },
        },
        orderBy: { completedAt: 'desc' },
        take: 10,
      },
      achievements: {
        include: {
          achievement: true,
        },
        orderBy: { unlockedAt: 'desc' },
      },
    },
  });

  if (!user) {
    throw new Error('User not found');
  }

  const totalChallenges = await prisma.challenge.count();
  const completedChallenges = await prisma.userChallenge.count({
    where: {
      userId,
      completed: true,
    },
  });

  return {
    userId: user.id,
    currentLevel: user.level,
    totalScore: user.totalScore,
    challengesCompleted: completedChallenges,
    totalChallenges,
    achievements: user.achievements.map((ua) => ({
      id: ua.achievement.id,
      name: ua.achievement.name,
      description: ua.achievement.description,
      unlockedAt: ua.unlockedAt,
    })),
    recentActivity: user.challenges.map((uc) => ({
      challengeId: uc.challenge.id,
      challengeTitle: uc.challenge.title,
      completedAt: uc.completedAt,
      score: uc.score,
    })),
  };
};

export const updateUserProgress = async (
  userId: string,
  challengeId: string,
  score: number,
  completed: boolean
) => {
  // Check if user exists
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new Error('User not found');
  }

  // Update user challenge record
  await prisma.userChallenge.upsert({
    where: {
      userId_challengeId: {
        userId,
        challengeId,
      },
    },
    update: {
      completed,
      score,
      completedAt: completed ? new Date() : null,
    },
    create: {
      userId,
      challengeId,
      completed,
      score,
      completedAt: completed ? new Date() : null,
    },
  });

  // Update user level based on total score
  const newLevel = Math.floor(user.totalScore / 200) + 1;
  if (newLevel > user.level) {
    await prisma.user.update({
      where: { id: userId },
      data: { level: newLevel },
    });
  }

  return { success: true };
};
