import quizItemsJson from "./quiz-items.json";

export type QuizItem = {
  greek: string;
  options: string[];
  correctAnswer: string;
};

export const quizItems = quizItemsJson as QuizItem[];
