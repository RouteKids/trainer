import type { Metadata } from "next";
import localFont from "next/font/local";

import { AppShell } from "@/components/app-shell";
import { OsProvider } from "@/lib/os";
import { ProgressProvider } from "@/lib/progress";

import "./globals.css";

const eesti = localFont({
  src: [
    { path: "../../public/fonts/GT-Eesti-Pro-Display-ULight.otf", weight: "300", style: "normal" },
    { path: "../../public/fonts/GT-Eesti-Pro-Display-Regular.otf", weight: "400", style: "normal" },
    { path: "../../public/fonts/GT-Eesti-Pro-Display-Medium.otf", weight: "500", style: "normal" },
    { path: "../../public/fonts/GT-Eesti-Pro-Display-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-eesti",
  display: "swap",
  fallback: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Тренажёр для Люси — O3-агент в Route Kids",
  description:
    "Интерактивное пособие по O3-агенту: установка, настройка, Confluence, чаты, календарь, данные, презентации и практика.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body className={eesti.variable}>
        <ProgressProvider>
          <OsProvider>
            <AppShell>{children}</AppShell>
          </OsProvider>
        </ProgressProvider>
      </body>
    </html>
  );
}
