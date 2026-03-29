"use client";

import { useState } from "react";
import type { QuizItem } from "../data/quiz";

type AnswerRecord = {
  greek: string;
  selectedAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
};

type QuizClientProps = {
  items: QuizItem[];
};

export function QuizClient({ items }: QuizClientProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);

  const currentItem = items[currentIndex];
  const total = items.length;
  const correctCount = answers.filter((answer) => answer.isCorrect).length;
  const isFinished = currentIndex >= total;

  const handleAnswer = (selectedAnswer: string) => {
    if (!currentItem) return;

    const isCorrect = selectedAnswer === currentItem.correctAnswer;

    setAnswers((prev) => [
      ...prev,
      {
        greek: currentItem.greek,
        selectedAnswer,
        correctAnswer: currentItem.correctAnswer,
        isCorrect
      }
    ]);
    setCurrentIndex((prev) => prev + 1);
  };

  const handleRestart = () => {
    setAnswers([]);
    setCurrentIndex(0);
  };

  if (isFinished) {
    const wrongCount = total - correctCount;
    const score = Math.round((correctCount / total) * 100);

    return (
      <section className="panel">
        <div className="eyebrow">Результат</div>
        <h2>Сессия завершена</h2>
        <p className="summary">
          Правильных ответов: <strong>{correctCount}</strong> из <strong>{total}</strong>
        </p>
        <div className="stats-grid">
          <div className="stat-card">
            <span>Процент</span>
            <strong>{score}%</strong>
          </div>
          <div className="stat-card">
            <span>Ошибок</span>
            <strong>{wrongCount}</strong>
          </div>
        </div>
        <div className="results-list">
          {answers.map((answer) => (
            <article
              key={`${answer.greek}-${answer.selectedAnswer}`}
              className={`result-row ${answer.isCorrect ? "correct" : "wrong"}`}
            >
              <div>
                <div className="word">{answer.greek}</div>
                <div className="result-meta">
                  Ответ: {answer.selectedAnswer}
                  {!answer.isCorrect ? ` · Правильно: ${answer.correctAnswer}` : ""}
                </div>
              </div>
              <strong>{answer.isCorrect ? "Верно" : "Ошибка"}</strong>
            </article>
          ))}
        </div>
        <button className="primary-button" onClick={handleRestart}>
          Пройти еще раз
        </button>
      </section>
    );
  }

  return (
    <section className="panel">
      <div className="progress-line">
        <span>
          Вопрос {currentIndex + 1} / {total}
        </span>
        <span>Верных: {correctCount}</span>
      </div>
      <div className="eyebrow">Переведи слово</div>
      <h2 className="greek-word">{currentItem.greek}</h2>
      <p className="summary">Выбери правильный перевод на русский язык.</p>
      <div className="answers-grid">
        {currentItem.options.map((option) => (
          <button key={option} className="answer-button" onClick={() => handleAnswer(option)}>
            {option}
          </button>
        ))}
      </div>
    </section>
  );
}
