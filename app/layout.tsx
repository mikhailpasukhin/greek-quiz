import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Greek Drill",
  description: "Учебный кабинет для изучения греческих слов с mock-auth и тренировками"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
