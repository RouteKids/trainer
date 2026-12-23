import type { Lesson } from "@/lib/types";
import { lessonRefs } from "@/lib/content";
import { checklists } from "@/lib/checklists";
import type { ProgressState } from "@/lib/progress";

export type LessonStat = {
  fraction: number;
  done: boolean;
  checked: number;
  practiceTotal: number;
  answered: number;
  correct: number;
  quizTotal: number;
};

export function lessonStat(lesson: Lesson, progress: ProgressState): LessonStat {
  const current = progress.lessons[lesson.id];
  const practiceTotal = lesson.practice.length;
  const quiz = lesson.quiz ?? [];
  const quizTotal = quiz.length;
  const total = practiceTotal + quizTotal;

  const checked = current ? Math.min(current.practice.length, practiceTotal) : 0;
  const answered = current
    ? quiz.filter((question, index) => typeof current.quiz[index] === "number").length
    : 0;
  const correct = current
    ? quiz.filter((question, index) => current.quiz[index] === question.answer).length
    : 0;

  const allPractice = practiceTotal === 0 || checked >= practiceTotal;
  const allCorrect = quizTotal === 0 || correct >= quizTotal;
  const done = Boolean(current?.completed) || (total > 0 && allPractice && allCorrect);

  const raw = total === 0 ? 0 : (checked + answered) / total;
  const fraction = done ? 1 : Math.min(0.99, raw);

  return { fraction, done, checked, practiceTotal, answered, correct, quizTotal };
}

export type CourseStat = {
  percent: number;
  done: number;
  started: number;
  total: number;
};

export function courseStat(progress: ProgressState): CourseStat {
  let sum = 0;
  let done = 0;
  let started = 0;

  for (const lesson of lessonRefs) {
    const stat = lessonStat(lesson, progress);
    sum += stat.fraction;
    if (stat.done) done += 1;
    if (stat.fraction > 0) started += 1;
  }

  const percent = lessonRefs.length === 0 ? 0 : Math.round((sum / lessonRefs.length) * 100);

  return { percent, done, started, total: lessonRefs.length };
}

export type ChecklistStat = {
  percent: number;
  done: number;
  total: number;
};

export function checklistStat(progress: ProgressState): ChecklistStat {
  const items = checklists.flatMap((group) => group.items);
  const done = items.filter((item) => Boolean(progress.checklist[item.id])).length;
  const total = items.length;
  return { percent: total === 0 ? 0 : Math.round((done / total) * 100), done, total };
}
