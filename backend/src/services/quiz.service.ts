import prisma from '../config/database.config';

export const getAllQuizzes = async () => {
  const quizzes = await prisma.quiz.findMany({
    include: {
      _count: {
        select: {
          questions: true,
        },
      },
    },
    orderBy: { createdAt: 'asc' },
  });

  return quizzes.map((quiz) => ({
    id: quiz.id,
    title: quiz.title,
    description: quiz.description,
    difficulty: quiz.difficulty,
    questionCount: quiz._count.questions,
    timeLimit: quiz.timeLimit,
    points: quiz.points,
  }));
};

export const getQuizById = async (quizId: string) => {
  const quiz = await prisma.quiz.findUnique({
    where: { id: quizId },
    include: {
      questions: {
        orderBy: { orderIndex: 'asc' },
      },
    },
  });

  if (!quiz) {
    throw new Error('Quiz not found');
  }

  return {
    id: quiz.id,
    title: quiz.title,
    questions: quiz.questions.map((q) => ({
      id: q.id,
      question: q.question,
      type: q.questionType,
      options: q.options,
      // Don't send correct answer to client
    })),
  };
};

export const submitQuiz = async (
  userId: string,
  quizId: string,
  answers: Array<{ questionId: string; answer: string }>
) => {
  // Get quiz with questions
  const quiz = await prisma.quiz.findUnique({
    where: { id: quizId },
    include: {
      questions: {
        orderBy: { orderIndex: 'asc' },
      },
    },
  });

  if (!quiz) {
    throw new Error('Quiz not found');
  }

  // Check answers
  const results = quiz.questions.map((question) => {
    const userAnswer = answers.find((a) => a.questionId === question.id);
    const isCorrect = userAnswer?.answer === question.correctAnswer;

    return {
      questionId: question.id,
      correct: isCorrect,
      userAnswer: userAnswer?.answer || '',
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
    };
  });

  const correctAnswers = results.filter((r) => r.correct).length;
  const totalQuestions = quiz.questions.length;
  const score = Math.round((correctAnswers / totalQuestions) * quiz.points);

  // Save attempt
  await prisma.userQuizAttempt.create({
    data: {
      userId,
      quizId,
      score,
      totalQuestions,
      correctAnswers,
      answers: answers as any,
    },
  });

  // Update user score if passed (e.g., 70% or more)
  if (correctAnswers / totalQuestions >= 0.7) {
    await prisma.user.update({
      where: { id: userId },
      data: {
        totalScore: { increment: score },
      },
    });
  }

  return {
    score,
    totalQuestions,
    correctAnswers,
    results,
  };
};
