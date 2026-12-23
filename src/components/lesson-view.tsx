"use client";

import Link from "next/link";
import type { LessonRef } from "@/lib/content";
import { useProgress } from "@/lib/progress";
import { lessonStat } from "@/lib/stats";
import { BlockView } from "./blocks";

export function LessonView({
  lesson,
  prev,
  next,
}: {
  lesson: LessonRef;
  prev: LessonRef | null;
  next: LessonRef | null;
}) {
  const { ready, state, isChecked, toggleCheck, getAnswer, setAnswer, completeLesson, resetLesson } =
    useProgress();

  const stat = lessonStat(lesson, state);
  const completed = ready && stat.done;

  return (
    <article>
      <div className="breadcrumbs">
        <Link href="/">Курс</Link>
        <span>/</span>
        <span>{lesson.moduleTitle}</span>
        <span>/</span>
        <span>Урок {lesson.lessonIndex + 1}</span>
      </div>

      <header className="lesson-head">
        <div className="lesson-head-main">
          <p className="eyebrow">{lesson.moduleTitle}</p>
          <h1>{lesson.title}</h1>
          <p className="lesson-goal">{lesson.goal}</p>
          <div className="lesson-meta">
            <span className="pill">{lesson.minutes} мин</span>
            <span className="pill">
              Практика: {ready ? stat.checked : 0}/{stat.practiceTotal}
            </span>
            {stat.quizTotal > 0 ? (
              <span className="pill">
                Вопросы: {ready ? stat.answered : 0}/{stat.quizTotal}
              </span>
            ) : null}
            {completed ? <span className="pill done">Пройден</span> : null}
          </div>
        </div>
        {lesson.gekkom ? (
          <img className="lesson-gekkom" src={`/gekkoms/${lesson.gekkom}.svg`} alt="" aria-hidden="true" />
        ) : null}
      </header>

      <div className="lesson-body">
        {lesson.blocks.map((block, index) => (
          <BlockView key={index} block={block} />
        ))}
      </div>

      <section className="practice">
        <h2>Практика</h2>
        <p className="practice-note">
          Отмечайте пункты, когда сделали. Урок засчитывается, когда вся практика
          отмечена и все вопросы отвечены верно. Прогресс растёт с каждым действием.
        </p>
        <ul className="check-list">
          {lesson.practice.map((item, index) => {
            const on = ready && isChecked(lesson.id, index);
            return (
              <li key={index}>
                <button
                  type="button"
                  className={`check-item${on ? " on" : ""}`}
                  aria-pressed={on}
                  onClick={() => toggleCheck(lesson.id, index)}
                >
                  <span className="check-box" aria-hidden="true">
                    ✓
                  </span>
                  <span className="check-text">{item}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {lesson.quiz && lesson.quiz.length > 0 ? (
        <section className="quiz">
          <h2>Проверьте себя</h2>
          {lesson.quiz.map((question, questionIndex) => {
            const answer = ready ? getAnswer(lesson.id, questionIndex) : null;
            return (
              <div className="quiz-question" key={questionIndex}>
                <p className="q">
                  {questionIndex + 1}. {question.q}
                </p>
                <div className="quiz-options">
                  {question.options.map((option, optionIndex) => {
                    let className = "quiz-option";
                    if (answer !== null) {
                      if (optionIndex === question.answer) className += " right";
                      else if (optionIndex === answer) className += " wrong";
                    }
                    return (
                      <button
                        type="button"
                        key={optionIndex}
                        className={className}
                        onClick={() => setAnswer(lesson.id, questionIndex, optionIndex)}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
                {answer !== null ? (
                  <p className="quiz-explain">
                    {answer === question.answer ? "Верно. " : "Не совсем. "}
                    {question.explain}
                  </p>
                ) : null}
              </div>
            );
          })}
        </section>
      ) : null}

      {lesson.trouble && lesson.trouble.length > 0 ? (
        <details className="trouble">
          <summary>Если что-то не работает</summary>
          <ul>
            {lesson.trouble.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </details>
      ) : null}

      <footer className="lesson-footer">
        {completed ? (
          <button type="button" className="button secondary" onClick={() => resetLesson(lesson.id)}>
            Пройти урок заново
          </button>
        ) : (
          <button type="button" className="button" onClick={() => completeLesson(lesson.id)}>
            Отметить урок пройденным
          </button>
        )}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {prev ? (
            <Link className="button ghost" href={`/lesson/${prev.id}`}>
              ← {prev.title}
            </Link>
          ) : null}
          {next ? (
            <Link className="button" href={`/lesson/${next.id}`}>
              {next.title} →
            </Link>
          ) : (
            <Link className="button" href="/checklists">
              Перейти к приёмке →
            </Link>
          )}
        </div>
      </footer>
    </article>
  );
}
