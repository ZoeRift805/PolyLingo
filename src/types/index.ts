export type LanguageCode = "en" | "ja" | "ko";

export type LevelCode = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type LessonType = "vocab" | "grammar" | "listening" | "speaking";

export interface User {
  id: string;
  email: string;
  nickname: string;
  language: LanguageCode;
  level: LevelCode;
  xp: number;
  streak: number;
  lastActiveDate?: string; // YYYY-MM-DD
  createdAt: string;
  unlockedAchievements: string[]; // codes
}

export interface Course {
  id: string;
  language: LanguageCode;
  level: LevelCode;
  title: string;
  description: string;
  emoji: string;
  unitCount: number;
  duration: string;
}

export interface Unit {
  id: string;
  courseId: string;
  index: number;
  title: string;
  lessons: LessonMeta[];
}

export interface LessonMeta {
  id: string;
  title: string;
  type: LessonType;
}

export interface VocabItem {
  id: string;
  word: string;
  phonetic: string;
  meaning: string;
  example: string;
  language: LanguageCode;
  level: LevelCode;
}

export interface GrammarQuestion {
  id: string;
  prompt: string;
  options: string[];
  answer: number; // index
  explanation: string;
  language: LanguageCode;
  level: LevelCode;
}

export interface ListeningItem {
  id: string;
  transcript: string;
  translation: string;
  question: string;
  options: string[];
  answer: number;
  language: LanguageCode;
  level: LevelCode;
}

export interface SpeakingItem {
  id: string;
  sentence: string;
  translation: string;
  language: LanguageCode;
  level: LevelCode;
}

export interface ProgressRecord {
  id: string; // `${userId}:${language}:${date}`
  userId: string;
  language: LanguageCode;
  date: string; // YYYY-MM-DD
  minutes: number;
  wordsLearned: number;
  lessonsCompleted: number;
  correct: number;
  total: number;
}

export interface Achievement {
  code: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  unlockHint: string;
}

export interface Post {
  id: string;
  userId: string;
  author: string;
  content: string;
  tags: string[];
  likes: number;
  likedBy: string[];
  comments: Comment[];
  createdAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  author: string;
  content: string;
  createdAt: string;
}

export interface VocabState {
  mastered: string[]; // vocab ids
  fuzzy: string[];
  weak: string[];
}
