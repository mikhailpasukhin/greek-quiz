import { Dashboard } from "../components/dashboard";
import { LoginForm } from "../components/login-form";
import { quizItems } from "../data/quiz";
import { mockUserStats, mockWordLists } from "../data/mock-data";
import { getCurrentUser } from "../lib/mock-auth";

type HomePageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function readSearchParam(
  value: string | string[] | undefined,
  fallback: string
) {
  if (typeof value === "string" && value.length > 0) {
    return value;
  }

  return fallback;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = searchParams ? await searchParams : undefined;
  const user = await getCurrentUser();
  const currentSection = readSearchParam(params?.section, "study");
  const currentMode = readSearchParam(params?.mode, "quiz");

  if (!user) {
    return (
      <main className="page-shell">
        <div className="hero-copy">
          <span className="hero-kicker">Greek Drill</span>
          <h1>Тренажер греческих слов</h1>
          <p>
            Пока продолжаем работать на моках в JSON, но уже с авторизацией и разделами
            приложения. После входа будут доступны обучение, списки слов и личная статистика.
          </p>
          <div className="feature-preview">
            <article>
              <strong>Изучение</strong>
              <span>Текущий квиз перенесен в отдельный режим внутри обучения.</span>
            </article>
            <article>
              <strong>Списки слов</strong>
              <span>Просмотр текущих подборок и подготовка к будущему добавлению новых.</span>
            </article>
            <article>
              <strong>Статистика</strong>
              <span>Изученные слова, точность и активность по каждому пользователю.</span>
            </article>
          </div>
        </div>
        <LoginForm />
      </main>
    );
  }

  const stats = mockUserStats.find((entry) => entry.username === user.username);

  if (!stats) {
    throw new Error(`Stats not found for ${user.username}`);
  }

  return (
    <main className="page-shell">
      <Dashboard
        currentSection={currentSection}
        currentMode={currentMode}
        user={user}
        stats={stats}
        wordLists={mockWordLists}
        quizItems={quizItems}
      />
    </main>
  );
}
