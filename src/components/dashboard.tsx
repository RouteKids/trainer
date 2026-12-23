"use client";

import Link from "next/link";
import { modules, totals, lessonRefs } from "@/lib/content";
import { useProgress } from "@/lib/progress";
import { checklistStat, courseStat, lessonStat } from "@/lib/stats";

function ProgressRing({ value }: { value: number }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <svg width="88" height="88" viewBox="0 0 88 88" role="img" aria-label={`Пройдено ${value}%`}>
      <circle cx="44" cy="44" r={radius} fill="none" stroke="#dbe6f3" strokeWidth="9" />
      <circle
        cx="44"
        cy="44"
        r={radius}
        fill="none"
        stroke="#005bff"
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform="rotate(-90 44 44)"
        style={{ transition: "stroke-dashoffset 0.5s ease" }}
      />
      <text
        x="44"
        y="49"
        textAnchor="middle"
        fontSize="18"
        fontWeight="700"
        fill="#032b44"
        fontFamily="inherit"
      >
        {value}%
      </text>
    </svg>
  );
}

export function Dashboard() {
  const { ready, state } = useProgress();

  const course = courseStat(state);
  const checklist = checklistStat(state);
  const percent = ready ? course.percent : 0;

  const nextLesson = ready
    ? lessonRefs.find((lesson) => !lessonStat(lesson, state).done) ??
      lessonRefs[lessonRefs.length - 1]
    : lessonRefs[0];

  const startedModules = modules.filter((module) =>
    module.lessons.some((lesson) => lessonStat(lesson, state).fraction > 0),
  ).length;

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">Пособие по O3-агенту · Route Kids</p>
          <h1>Тренажёр для Люси</h1>
          <p className="lead">
            Инструкции для macOS и Windows: переключайте систему в меню, и подсказки
            с командами подстроятся. Внутри — 43 урока, готовые промпты, практика и
            проверка себя. Прогресс сохраняется в браузере.
          </p>
          <div className="hero-actions">
            <Link className="button" href={`/lesson/${nextLesson.id}`}>
              {percent === 0
                ? "Начать курс"
                : percent === 100
                  ? "Повторить последний урок"
                  : "Продолжить обучение"}
            </Link>
            <Link className="button secondary" href="/checklists">
              Чек-листы установки
            </Link>
          </div>
          <div className="hero-facts">
            <span>
              <b>{totals.modules}</b> модулей
            </span>
            <span>
              <b>{totals.lessons}</b> уроков
            </span>
            <span>
              <b>{Math.round(totals.minutes / 60)}</b> часов с практикой
            </span>
            {ready ? (
              <span>
                <b>{startedModules}</b> модулей начато
              </span>
            ) : null}
            {ready ? (
              <span>
                Чек-листы: <b>{checklist.done}</b> из {checklist.total}
              </span>
            ) : null}
          </div>
        </div>
        <div style={{ display: "grid", justifyItems: "center", gap: 12 }}>
          <img
            className="hero-gekkom"
            src="/gekkoms/with_laptop.svg"
            alt="Гекком за ноутбуком"
          />
          <ProgressRing value={percent} />
        </div>
      </section>

      <div className="section-head">
        <h2>Курс</h2>
        <span className="muted" style={{ fontSize: 14 }}>
          Идите по порядку или открывайте нужный модуль
        </span>
      </div>

      <div className="module-grid">
        {modules.map((module) => {
          const stats = module.lessons.map((lesson) => lessonStat(lesson, state));
          const done = stats.filter((stat) => ready && stat.done).length;
          const started = stats.some((stat) => ready && stat.fraction > 0);
          const total = module.lessons.length;
          const complete = done === total && total > 0;
          return (
            <Link className="module-card" key={module.id} href={`/lesson/${module.lessons[0].id}`}>
              <div className="module-card-top">
                <img src={`/gekkoms/${module.gekkom}.svg`} alt="" aria-hidden="true" />
                {complete ? (
                  <span className="pill done">Пройден</span>
                ) : started ? (
                  <span className="pill blue">
                    {done}/{total}
                  </span>
                ) : (
                  <span className="pill">{total} урока</span>
                )}
              </div>
              <h3>{module.title}</h3>
              <p>{module.summary}</p>
              <div className="module-meta">
                <span>
                  {module.lessons.reduce((sum, lesson) => sum + lesson.minutes, 0)} мин
                </span>
                <span aria-hidden="true">·</span>
                <span>{started ? "продолжить" : "начать"}</span>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="section-head">
        <h2>Справочник</h2>
      </div>

      <div className="module-grid">
        <Link className="module-card" href="/prompts">
          <div className="module-card-top">
            <img src="/gekkoms/message_blob.svg" alt="" aria-hidden="true" />
            <span className="pill">Шпаргалка</span>
          </div>
          <h3>Все промпты</h3>
          <p>
            Готовые формулировки с поиском: скопировали, подставили значения,
            отправили агенту.
          </p>
        </Link>
        <Link className="module-card" href="/checklists">
          <div className="module-card-top">
            <img src="/gekkoms/gekkom_approval.svg" alt="" aria-hidden="true" />
            <span className="pill">Чек-листы</span>
          </div>
          <h3>Установка и приёмка</h3>
          <p>
            Что должно быть настроено в первый день, как проверить работу и
            не забыть про безопасность.
          </p>
        </Link>
      </div>

      <p className="muted" style={{ marginTop: 36, fontSize: 14 }}>
        Прогресс хранится только в этом браузере. Печать: Ctrl/Cmd + P — удобно,
        если хочется пособие на бумаге.
      </p>
    </>
  );
}
