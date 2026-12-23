import type { Lesson, Module } from "@/lib/types";
import { intro } from "./01-intro";
import { start } from "./02-start";
import { workspace } from "./03-workspace";
import { tasks } from "./04-tasks";
import { confluence } from "./05-confluence";
import { chats } from "./06-chats";
import { calendar } from "./07-calendar";
import { meetings } from "./08-meetings";
import { words } from "./09-words";
import { data } from "./10-data";
import { money } from "./11-money";
import { visuals } from "./12-visuals";
import { ideas } from "./13-ideas";
import { habits } from "./14-habits";

export const modules: Module[] = [
  intro,
  start,
  workspace,
  tasks,
  confluence,
  chats,
  calendar,
  meetings,
  words,
  data,
  money,
  visuals,
  ideas,
  habits,
];

export type LessonRef = Lesson & {
  moduleId: string;
  moduleTitle: string;
  moduleIndex: number;
  lessonIndex: number;
};

export const lessonRefs: LessonRef[] = modules.flatMap((module, moduleIndex) =>
  module.lessons.map((lesson, lessonIndex) => ({
    ...lesson,
    moduleId: module.id,
    moduleTitle: module.title,
    moduleIndex,
    lessonIndex,
  })),
);

export const totals = {
  modules: modules.length,
  lessons: lessonRefs.length,
  minutes: lessonRefs.reduce((sum, lesson) => sum + lesson.minutes, 0),
};

export function getLesson(id: string): LessonRef | undefined {
  return lessonRefs.find((lesson) => lesson.id === id);
}

export function getModule(id: string): Module | undefined {
  return modules.find((module) => module.id === id);
}

export function getNeighbours(id: string): {
  prev: LessonRef | null;
  next: LessonRef | null;
} {
  const index = lessonRefs.findIndex((lesson) => lesson.id === id);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? lessonRefs[index - 1] : null,
    next: index < lessonRefs.length - 1 ? lessonRefs[index + 1] : null,
  };
}

export type PromptEntry = {
  id: string;
  lessonId: string;
  lessonTitle: string;
  moduleTitle: string;
  moduleId: string;
  title: string;
  text: string;
};

export const prompts: PromptEntry[] = lessonRefs.flatMap((lesson) =>
  lesson.blocks
    .map((block, blockIndex) => ({ block, blockIndex }))
    .filter(
      (item): item is { block: { kind: "prompt"; title?: string; text: string }; blockIndex: number } =>
        item.block.kind === "prompt",
    )
    .map(({ block, blockIndex }) => ({
      id: `${lesson.id}-${blockIndex}`,
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      moduleTitle: lesson.moduleTitle,
      moduleId: lesson.moduleId,
      title: block.title ?? "Промпт",
      text: block.text,
    })),
);

export function moduleProgress(
  module: Module,
  isCompleted: (lessonId: string) => boolean,
): { done: number; total: number } {
  const done = module.lessons.filter((lesson) => isCompleted(lesson.id)).length;
  return { done, total: module.lessons.length };
}
