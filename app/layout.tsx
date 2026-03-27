import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Трансмиссии Минск",
  description: "Редакционный сервис выбора сервисов по ремонту трансмиссий в Минске."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
