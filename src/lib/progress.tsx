"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "route-kids-trainer:v1";

export type LessonProgress = {
  practice: number[];
  quiz: Record<string, number>;
  completed: boolean;
};

export type ProgressState = {
  lessons: Record<string, LessonProgress>;
  checklist: Record<string, boolean>;
};

const EMPTY: ProgressState = { lessons: {}, checklist: {} };

type ProgressApi = {
  ready: boolean;
  state: ProgressState;
  isChecked: (lessonId: string, index: number) => boolean;
  toggleCheck: (lessonId: string, index: number) => void;
  getAnswer: (lessonId: string, question: number) => number | null;
  setAnswer: (lessonId: string, question: number, option: number) => void;
  completeLesson: (lessonId: string) => void;
  resetLesson: (lessonId: string) => void;
  isChecklistDone: (itemId: string) => boolean;
  toggleChecklist: (itemId: string) => void;
  reset: () => void;
};

const ProgressContext = createContext<ProgressApi | null>(null);

function read(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      lessons: parsed.lessons ?? {},
      checklist: parsed.checklist ?? {},
    };
  } catch {
    return EMPTY;
  }
}

function write(state: ProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Приватный режим: прогресс живёт только до закрытия вкладки.
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(EMPTY);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setState(read());
    setReady(true);
  }, []);

  const update = useCallback((updater: (prev: ProgressState) => ProgressState) => {
    setState((prev) => {
      const next = updater(prev);
      write(next);
      return next;
    });
  }, []);

  const api = useMemo<ProgressApi>(() => {
    const lesson = (id: string): LessonProgress =>
      state.lessons[id] ?? { practice: [], quiz: {}, completed: false };

    const patchLesson = (id: string, patch: (current: LessonProgress) => LessonProgress) =>
      update((prev) => {
        const current = prev.lessons[id] ?? { practice: [], quiz: {}, completed: false };
        return { ...prev, lessons: { ...prev.lessons, [id]: patch(current) } };
      });

    return {
      ready,
      state,
      isChecked: (lessonId, index) => lesson(lessonId).practice.includes(index),
      toggleCheck: (lessonId, index) =>
        patchLesson(lessonId, (current) => ({
          ...current,
          practice: current.practice.includes(index)
            ? current.practice.filter((item) => item !== index)
            : [...current.practice, index],
        })),
      getAnswer: (lessonId, question) => {
        const value = lesson(lessonId).quiz[question];
        return typeof value === "number" ? value : null;
      },
      setAnswer: (lessonId, question, option) =>
        patchLesson(lessonId, (current) => ({
          ...current,
          quiz: { ...current.quiz, [question]: option },
        })),
      completeLesson: (lessonId) =>
        patchLesson(lessonId, (current) => ({ ...current, completed: true })),
      resetLesson: (lessonId) =>
        patchLesson(lessonId, (current) => ({
          ...current,
          practice: [],
          quiz: {},
          completed: false,
        })),
      isChecklistDone: (itemId) => Boolean(state.checklist[itemId]),
      toggleChecklist: (itemId) =>
        update((prev) => ({
          ...prev,
          checklist: { ...prev.checklist, [itemId]: !prev.checklist[itemId] },
        })),
      reset: () => update(() => EMPTY),
    };
  }, [state, ready, update]);

  return <ProgressContext.Provider value={api}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressApi {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress должен вызываться внутри ProgressProvider");
  }
  return context;
}
