export interface User {
  id: string;
  username: string;
  email: string;
  level: number;
  totalScore: number;
  currentStreak?: number;
  longestStreak?: number;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  instructions: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  points: number;
  starterCode?: string;
  testCases: Array<{
    description: string;
    expectedOutput: string;
    input: any;
  }>;
  hints?: string[];
  isCompleted?: boolean;
  // Story fields
  storyTitle?: string | null;
  storyChapter?: number | null;
  storyContext?: string | null;
  storyNarrative?: string | null;
  storyProgress?: {
    currentChapter: number;
    totalChapters: number;
  } | null;
  // NPC/Quest fields (SQL Island style)
  npcName?: string | null;
  npcAvatar?: string | null;
  npcRole?: string | null;
  npcDialogue?: string | null;
  locationName?: string | null;
  locationIcon?: string | null;
  questObjective?: string | null;
  successMessage?: string | null;
  queryResultData?: Array<Record<string, any>> | null;
  // Next challenge info
  nextChallenge?: {
    id: string;
    title: string;
    chapter: number;
  } | null;
}

export interface Quiz {
  id: string;
  title: string;
  description?: string;
  difficulty: string;
  questionCount: number;
  timeLimit?: number;
  points: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  type: string;
  options?: string[];
}

export interface GameProgress {
  userId: string;
  currentLevel: number;
  totalScore: number;
  challengesCompleted: number;
  totalChallenges: number;
  achievements: Array<{
    id: string;
    name: string;
    description: string;
    unlockedAt: string;
  }>;
  recentActivity: Array<{
    challengeId: string;
    challengeTitle: string;
    completedAt: string;
    score: number;
  }>;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  username: string;
  totalScore: number;
  challengesCompleted: number;
  level: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
}
