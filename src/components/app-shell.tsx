"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { modules, totals, lessonRefs } from "@/lib/content";
import { useProgress } from "@/lib/progress";
import { useOs } from "@/lib/os";
import { checklistStat, courseStat, lessonStat } from "@/lib/stats";

function OsSwitch() {
  const { os, setOs } = useOs();

  return (
    <div className="os-switch" role="group" aria-label="Инструкции для системы">
      <button
        type="button"
        className={os === "mac" ? "active" : ""}
        aria-pressed={os === "mac"}
        onClick={() => setOs("mac")}
      >
        macOS
      </button>
      <button
        type="button"
        className={os === "win" ? "active" : ""}
        aria-pressed={os === "win"}
        onClick={() => setOs("win")}
      >
        Windows
      </button>
    </div>
  );
}

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { state } = useProgress();

  return (
    <nav>
      {modules.map((module) => {
        const moduleHref = `/lesson/${module.lessons[0].id}`;
        return (
          <div className="nav-block" key={module.id}>
            <Link className="nav-module" href={moduleHref} onClick={onNavigate}>
              <span>{module.title}</span>
            </Link>
            {module.lessons.map((lesson) => {
              const href = `/lesson/${lesson.id}`;
              const active = pathname === href;
              const done = lessonStat(lesson, state).done;
              return (
                <Link
                  key={lesson.id}
                  href={href}
                  onClick={onNavigate}
                  className={`nav-lesson${active ? " active" : ""}`}
                >
                  <span className={`nav-dot${done ? " done" : ""}`} />
                  <span>{lesson.title}</span>
                </Link>
              );
            })}
          </div>
        );
      })}
    </nav>
  );
}

function ProgressSummary() {
  const { state, ready } = useProgress();
  const course = courseStat(state);
  const checklist = checklistStat(state);

  return (
    <div className="sidebar-progress">
      <div className="sidebar-progress-row">
        <span>Уроки</span>
        <b>{ready ? `${course.percent}%` : "—"}</b>
      </div>
      <div className="bar" aria-hidden="true">
        <span style={{ width: ready ? `${course.percent}%` : "0%" }} />
      </div>
      <div className="muted" style={{ fontSize: 12.5, marginTop: 6 }}>
        {ready ? `Завершено ${course.done} из ${totals.lessons}` : "Загрузка прогресса…"}
      </div>
      <div className="muted" style={{ fontSize: 12.5 }}>
        {ready ? `В работе: ${Math.max(0, course.started - course.done)}` : ""}
      </div>

      <div className="sidebar-progress-row" style={{ marginTop: 14 }}>
        <span>Чек-листы</span>
        <b style={{ color: "var(--green-ink)" }}>{ready ? `${checklist.done}/${checklist.total}` : "—"}</b>
      </div>
      <div className="bar" aria-hidden="true">
        <span style={{ width: ready ? `${checklist.percent}%` : "0%", background: "var(--green)" }} />
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { ready } = useProgress();

  return (
    <div className="app">
      <aside className="sidebar">
        <Link href="/" className="sidebar-brand">
          <span className="brand-mark">RK</span>
          <span className="brand-text">
            <span className="brand-title">Тренажёр</span>
            <span className="brand-sub">Route Kids · O3</span>
          </span>
        </Link>

        <OsSwitch />

        <Link className="sidebar-home" href="/">
          Главная
        </Link>
        <Link className="sidebar-home" href="/prompts">
          Все промпты
        </Link>
        <Link className="sidebar-home" href="/checklists">
          Чек-листы
        </Link>

        <ProgressSummary />

        <div className="nav-title">Курс</div>
        {ready ? <NavList /> : null}
      </aside>

      <main className="main">
        <div className="content">
          <details className="mobile-nav">
            <summary>Меню курса · {lessonRefs.length} уроков</summary>
            <OsSwitch />
            <ProgressSummary />
            <NavList />
          </details>
          {children}
        </div>
      </main>
    </div>
  );
}
