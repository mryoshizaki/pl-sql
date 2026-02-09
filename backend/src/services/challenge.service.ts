import prisma from '../config/database.config';
import { executePLSQLCode } from '../utils/plsql-validator';

export const getAllChallenges = async (filters: {
  difficulty?: string;
  category?: string;
  page?: number;
  limit?: number;
  userId?: string;
}) => {
  const { difficulty, category, page = 1, limit = 10, userId } = filters;
  const skip = (page - 1) * limit;

  const where: any = {};
  if (difficulty) where.difficulty = difficulty;
  if (category) where.category = category;

  const includeOption: any = {
    story: {
      select: {
        id: true,
        title: true,
      },
    },
  };

  if (userId) {
    includeOption.userChallenges = {
      where: { userId },
      select: {
        completed: true,
        score: true,
      },
    };
  }

  const [challenges, total] = await Promise.all([
    prisma.challenge.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'asc' },
      include: includeOption,
    }),
    prisma.challenge.count({ where }),
  ]);

  const challengesWithProgress = challenges.map((challenge: any) => {
    // Determine completion status
    let isCompleted = false;
    if (userId && challenge.userChallenges) {
      // userChallenges is an array, check if any entry has completed = true
      if (Array.isArray(challenge.userChallenges) && challenge.userChallenges.length > 0) {
        isCompleted = challenge.userChallenges[0].completed === true || challenge.userChallenges[0].completed === 'true';
      }
    }
    
    return {
      id: challenge.id,
      title: challenge.title,
      description: challenge.description,
      difficulty: challenge.difficulty,
      category: challenge.category,
      points: challenge.points,
      isCompleted,
      // Include story fields for proper display
      storyTitle: challenge.story?.title || null,
      storyChapter: challenge.storyChapter || null,
    };
  });

  return {
    challenges: challengesWithProgress,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getChallengeById = async (challengeId: string, userId?: string) => {
  const challenge = await prisma.challenge.findUnique({
    where: { id: challengeId },
    include: {
      story: {
        select: {
          id: true,
          title: true,
          description: true,
          totalChapters: true,
        },
      },
      ...(userId ? {
        userChallenges: {
          where: { userId },
          select: {
            completed: true,
            score: true,
          },
        },
      } : {}),
    },
  });

  if (!challenge) {
    throw new Error('Challenge not found');
  }

  // Get next challenge in the story if this is a storyline challenge
  let nextChallenge = null;
  if (challenge.storyId && challenge.storyChapter) {
    const nextChapter = challenge.storyChapter + 1;
    const next = await prisma.challenge.findFirst({
      where: {
        storyId: challenge.storyId,
        storyChapter: nextChapter,
      },
      select: {
        id: true,
        title: true,
        storyChapter: true,
      },
    });
    if (next) {
      nextChallenge = {
        id: next.id,
        title: next.title,
        chapter: next.storyChapter,
      };
    }
  }

  const challengeData: any = challenge;
  const isCompleted = userId && challengeData.userChallenges?.[0]?.completed || false;

  return {
    id: challenge.id,
    title: challenge.title,
    description: challenge.description,
    instructions: challenge.instructions,
    difficulty: challenge.difficulty,
    category: challenge.category,
    points: challenge.points,
    starterCode: challenge.starterCode,
    testCases: challenge.testCases,
    hints: challenge.hints,
    isCompleted,
    // Story fields
    storyTitle: challenge.story?.title,
    storyChapter: challenge.storyChapter,
    storyContext: challenge.storyContext,
    storyNarrative: challenge.storyNarrative,
    storyProgress: challenge.story
      ? {
          currentChapter: challenge.storyChapter || 1,
          totalChapters: challenge.story.totalChapters,
        }
      : null,
    // NPC/Quest fields
    npcName: challenge.npcName,
    npcAvatar: challenge.npcAvatar,
    npcRole: challenge.npcRole,
    npcDialogue: challenge.npcDialogue,
    locationName: challenge.locationName,
    locationIcon: challenge.locationIcon,
    questObjective: challenge.questObjective,
    successMessage: challenge.successMessage,
    queryResultData: challenge.queryResultData,
    // Next challenge info
    nextChallenge,
  };
};

export const submitChallenge = async (
  userId: string,
  challengeId: string,
  code: string
) => {
  // Get challenge
  const challenge = await prisma.challenge.findUnique({
    where: { id: challengeId },
  });

  if (!challenge) {
    throw new Error('Challenge not found');
  }

  // Execute code
  const testCases = challenge.testCases as any[];
  let executionResult;
  try {
    executionResult = await executePLSQLCode(code, testCases);
  } catch (error: any) {
    // If validation throws an error, return a failed result
    throw new Error(error.message || 'Code execution failed');
  }

  // Get or create user challenge record
  let userChallenge = await prisma.userChallenge.findUnique({
    where: {
      userId_challengeId: {
        userId,
        challengeId,
      },
    },
  });

  // Check if challenge is already completed
  const isAlreadyCompleted = userChallenge?.completed || false;
  
  // If already completed, reject the submission
  if (isAlreadyCompleted) {
    throw new Error('This challenge has already been completed. You cannot submit it again.');
  }
  
  // Get current attempts count
  const currentAttempts = userChallenge?.attempts || 0;
  const newAttempts = currentAttempts + 1;
  
  const updateData: any = {
    attempts: newAttempts,
    codeSubmitted: code,
  };

  let pointsAwarded = 0;
  let isFirstCompletion = false;

  if (executionResult.passed) {
    const score = challenge.points;
    updateData.completed = true;
    updateData.completedAt = new Date();
    
    // Only award points if not already completed
    if (!isAlreadyCompleted) {
      updateData.score = score;
      pointsAwarded = score;
      isFirstCompletion = true;

      // Update user total score only on first completion
      await prisma.user.update({
        where: { id: userId },
        data: {
          totalScore: { increment: score },
        },
      });
    } else {
      // Keep the original score if already completed
      updateData.score = userChallenge?.score || 0;
      pointsAwarded = 0;
    }
  }

  if (userChallenge) {
    userChallenge = await prisma.userChallenge.update({
      where: { id: userChallenge.id },
      data: updateData,
    });
  } else {
    // For create, ensure all values are primitives, not Prisma operations
    userChallenge = await prisma.userChallenge.create({
      data: {
        userId,
        challengeId,
        attempts: newAttempts,
        codeSubmitted: code,
        completed: updateData.completed || false,
        score: updateData.score || 0,
        completedAt: updateData.completedAt || null,
      },
    });
  }

  return {
    passed: executionResult.passed,
    testResults: executionResult.testResults,
    score: pointsAwarded,
    message: executionResult.output,
    isFirstCompletion: isFirstCompletion,
    alreadyCompleted: isAlreadyCompleted && executionResult.passed,
  };
};
