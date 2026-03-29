import usersJson from "./users.json";
import wordListsJson from "./word-lists.json";
import userStatsJson from "./user-stats.json";

export type MockUser = {
  username: string;
  password: string;
  displayName: string;
  role: "owner" | "student";
};

export type WordList = {
  id: string;
  title: string;
  description: string;
  updatedAt: string;
  wordCount: number;
  studiedWords: number;
  words: string[];
};

export type UserStats = {
  username: string;
  studiedWords: number;
  masteredWords: number;
  listsInProgress: number;
  quizSessions: number;
  accuracy: number;
  weeklyGoal: number;
  recentActivity: string[];
};

export const mockUsers = usersJson as MockUser[];
export const mockWordLists = wordListsJson as WordList[];
export const mockUserStats = userStatsJson as UserStats[];
