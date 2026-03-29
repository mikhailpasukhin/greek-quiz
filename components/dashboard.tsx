"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { QuizClient } from "./quiz-client";
import { logoutAction } from "../app/actions";
import type { QuizItem } from "../data/quiz";
import type { SessionUser } from "../lib/mock-auth";
import type { UserStats, WordList } from "../data/mock-data";

type DashboardProps = {
  currentSection: string;
  currentMode: string;
  user: SessionUser;
  stats: UserStats;
  wordLists: WordList[];
  quizItems: QuizItem[];
};

const sections = [
  { id: "study", label: "Изучение", shortLabel: "И" },
  { id: "lists", label: "Списки слов", shortLabel: "С" },
  { id: "stats", label: "Статистика", shortLabel: "Т" }
];

const studyModes = [
  {
    id: "quiz",
    title: "Быстрый квиз",
    description: "Текущий формат тренировки: слово на греческом, четыре варианта и итог по сессии.",
    status: "active"
  },
  {
    id: "cards",
    title: "Карточки",
    description: "Планируемый режим для повторения и знакомства с новыми словами.",
    status: "planned"
  },
  {
    id: "review",
    title: "Повторение по ошибкам",
    description: "Следующий кандидат на развитие после квиза и карточек.",
    status: "planned"
  }
] as const;

function StudySection({ currentMode, quizItems }: { currentMode: string; quizItems: QuizItem[] }) {
  const activeMode = studyModes.find((mode) => mode.id === currentMode) ?? studyModes[0];

  return (
    <section className="content-column">
      <div className="content-hero panel">
        <div>
          <div className="eyebrow">Изучение</div>
          <h2>Тренировка сейчас</h2>
          <p className="summary section-summary wide">
            Основной фокус на контенте: сначала сам режим обучения, потом остальные варианты.
          </p>
        </div>
        <div className="active-mode-pill">{activeMode.title}</div>
      </div>
      {activeMode.id === "quiz" ? <QuizClient items={quizItems} /> : null}
      <div className="section-header">
        <div>
          <div className="eyebrow">Режимы</div>
          <h2>Что доступно в обучении</h2>
        </div>
        <p className="summary section-summary">
          Быстрый квиз активен сейчас, остальные режимы остаются как дорожная карта.
        </p>
      </div>
      <div className="mode-grid compact">
        {studyModes.map((mode) => {
          const isActive = mode.id === activeMode.id;
          const href = mode.status === "active" ? `/?section=study&mode=${mode.id}` : "#";

          return (
            <article key={mode.id} className={`mode-card ${isActive ? "active" : ""}`}>
              <div className="mode-row">
                <h3>{mode.title}</h3>
                <span className={`mode-badge ${mode.status}`}>{mode.status === "active" ? "Сейчас" : "Скоро"}</span>
              </div>
              <p>{mode.description}</p>
              {mode.status === "active" ? (
                <Link href={href} className="inline-link">
                  Открыть режим
                </Link>
              ) : (
                <span className="inline-link muted-link">Появится позже</span>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ListsSection({ wordLists }: { wordLists: WordList[] }) {
  return (
    <section className="content-column">
      <div className="section-header">
        <div>
          <div className="eyebrow">Списки слов</div>
          <h2>Текущие подборки</h2>
        </div>
        <p className="summary section-summary">
          Пока данные берутся из JSON. Здесь же позже появится добавление новых списков и слов.
        </p>
      </div>
      <div className="list-grid">
        {wordLists.map((list) => (
          <article key={list.id} className="panel list-card">
            <div className="list-card-head">
              <div>
                <h3>{list.title}</h3>
                <p>{list.description}</p>
              </div>
              <span className="list-date">{list.updatedAt}</span>
            </div>
            <div className="list-metrics">
              <div>
                <span>Всего слов</span>
                <strong>{list.wordCount}</strong>
              </div>
              <div>
                <span>Изучено</span>
                <strong>{list.studiedWords}</strong>
              </div>
            </div>
            <div className="tag-row">
              {list.words.map((word) => (
                <span key={word} className="word-tag">
                  {word}
                </span>
              ))}
            </div>
          </article>
        ))}
        <article className="panel list-card placeholder-card">
          <div className="eyebrow">Следующий шаг</div>
          <h3>Добавление списков и слов</h3>
          <p>
            Подготовил место в интерфейсе. Когда захочешь, следующим шагом подключим создание и
            редактирование поверх тех же моков или уже через API.
          </p>
        </article>
      </div>
    </section>
  );
}

function StatsSection({ stats }: { stats: UserStats }) {
  const progress = Math.min(100, Math.round((stats.studiedWords / stats.weeklyGoal) * 100));

  return (
    <section className="content-column">
      <div className="section-header">
        <div>
          <div className="eyebrow">Статистика</div>
          <h2>Прогресс по изучению слов</h2>
        </div>
        <p className="summary section-summary">
          Авторизованный пользователь видит свои мок-метрики: изученные слова, сессии и точность.
        </p>
      </div>
      <div className="stats-dashboard">
        <div className="stats-grid wide">
          <div className="stat-card">
            <span>Изучено слов</span>
            <strong>{stats.studiedWords}</strong>
          </div>
          <div className="stat-card">
            <span>Закреплено</span>
            <strong>{stats.masteredWords}</strong>
          </div>
          <div className="stat-card">
            <span>Сессий квиза</span>
            <strong>{stats.quizSessions}</strong>
          </div>
          <div className="stat-card">
            <span>Точность</span>
            <strong>{stats.accuracy}%</strong>
          </div>
        </div>
        <div className="panel progress-panel">
          <div className="mode-row">
            <h3>Недельная цель</h3>
            <strong>
              {stats.studiedWords} / {stats.weeklyGoal}
            </strong>
          </div>
          <div className="progress-bar">
            <span style={{ width: `${progress}%` }} />
          </div>
          <p className="summary">В процессе {stats.listsInProgress} активных списка.</p>
        </div>
        <div className="panel activity-panel">
          <h3>Последняя активность</h3>
          <div className="activity-list">
            {stats.recentActivity.map((item) => (
              <article key={item} className="activity-item">
                {item}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Dashboard({
  currentSection,
  currentMode,
  user,
  stats,
  wordLists,
  quizItems
}: DashboardProps) {
  const activeSection = sections.find((section) => section.id === currentSection)?.id ?? "study";
  const activeSectionMeta = sections.find((section) => section.id === activeSection) ?? sections[0];
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [activeSection, currentMode]);

  return (
    <div
      className={`workspace-shell ${isSidebarCollapsed ? "sidebar-collapsed" : ""} ${isSidebarOpen ? "sidebar-open" : ""}`}
    >
      <header className="panel app-topbar">
        <div className="topbar-group">
          <button
            className="menu-toggle"
            type="button"
            onClick={() => setIsSidebarOpen((prev) => !prev)}
            aria-label={isSidebarOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={isSidebarOpen}
          >
            <span />
            <span />
            <span />
          </button>
          <div className="topbar-copy">
            <span className="hero-kicker">Greek Drill</span>
            <h1>{activeSectionMeta.label}</h1>
          </div>
        </div>
        <div className="topbar-actions">
          <div className="user-chip">
            <strong>{user.displayName}</strong>
            <span>{user.username}</span>
          </div>
          <button
            className="secondary-button collapse-toggle"
            type="button"
            onClick={() => setIsSidebarCollapsed((prev) => !prev)}
          >
            {isSidebarCollapsed ? "Развернуть меню" : "Свернуть меню"}
          </button>
          <form action={logoutAction}>
            <button className="secondary-button" type="submit">
              Выйти
            </button>
          </form>
        </div>
      </header>
      <div
        className={`sidebar-backdrop ${isSidebarOpen ? "visible" : ""}`}
        onClick={() => setIsSidebarOpen(false)}
        aria-hidden={!isSidebarOpen}
      />
      <main className="workspace-main">
        {activeSection === "lists" ? (
          <ListsSection wordLists={wordLists} />
        ) : activeSection === "stats" ? (
          <StatsSection stats={stats} />
        ) : (
          <StudySection currentMode={currentMode} quizItems={quizItems} />
        )}
      </main>
      <aside className="panel workspace-sidebar">
        <div className="sidebar-header">
          <div className="eyebrow">Навигация</div>
          <h2>{user.displayName}</h2>
          <p className="summary">
            Логин: <strong>{user.username}</strong> · роль: <strong>{user.role}</strong>
          </p>
        </div>
        <nav className="section-nav" aria-label="Разделы приложения">
          {sections.map((section) => (
            <Link
              key={section.id}
              href={`/?section=${section.id}${section.id === "study" ? `&mode=${currentMode || "quiz"}` : ""}`}
              className={`section-link ${activeSection === section.id ? "active" : ""}`}
            >
              <span className="section-link-short">{section.shortLabel}</span>
              <span className="section-link-label">{section.label}</span>
            </Link>
          ))}
        </nav>
        <div className="sidebar-note">
          <span>Дальше сюда можно добавить управление новыми списками, словами и режимами обучения.</span>
        </div>
      </aside>
    </div>
  );
}
