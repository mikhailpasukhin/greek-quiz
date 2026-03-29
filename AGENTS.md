# Agent Notes for `greek-quiz`

Этот проект уже развернут и запущен через `pm2` пользователя `web`.

## Current state

- framework: `Next.js`
- port: `3001`
- pm2 app name: `greek-quiz`
- process owner: `web`
- run mode: production via `npm start`

## Current product scope

Приложение является первым frontend MVP для личного изучения греческих слов.

Рабочий сценарий сейчас такой:

- показывается греческое слово
- пользователь выбирает один из 4 русских вариантов
- ответ сохраняется как правильный или неправильный
- после 10 вопросов показывается статистика по сессии

Данные пока моковые и лежат локально в `data/quiz.ts`.

## Important paths

- app page: `/home/web/apps/greek-quiz/app/page.tsx`
- client quiz logic: `/home/web/apps/greek-quiz/components/quiz-client.tsx`
- mock data: `/home/web/apps/greek-quiz/data/quiz.ts`
- pm2 config: `/home/web/apps/greek-quiz/ecosystem.config.cjs`

## Commands

Install dependencies:

```bash
sudo -u web -H bash -lc 'cd /home/web/apps/greek-quiz && npm install'
```

Development:

```bash
sudo -u web -H bash -lc 'cd /home/web/apps/greek-quiz && npm run dev'
```

Production build:

```bash
sudo -u web -H bash -lc 'cd /home/web/apps/greek-quiz && npm run build'
```

Restart deployed app:

```bash
sudo -u web -H bash -lc 'cd /home/web/apps/greek-quiz && pm2 restart greek-quiz && pm2 save'
```

Full redeploy after code changes:

```bash
sudo -u web -H bash -lc '
  cd /home/web/apps/greek-quiz &&
  npm install &&
  npm run build &&
  pm2 restart greek-quiz &&
  pm2 save
'
```

Logs:

```bash
sudo -u web -H pm2 logs greek-quiz
```

## Do not forget

1. Использовать `pm2` пользователя `web`, не `root`.
2. После изменений в конфиге процессов делать `pm2 save`.
3. Если меняется порт, обновить `package.json`, `ecosystem.config.cjs` и документацию.
