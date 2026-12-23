import { notFound } from "next/navigation";

import { LessonView } from "@/components/lesson-view";
import { getLesson, getNeighbours, lessonRefs } from "@/lib/content";

export function generateStaticParams() {
  return lessonRefs.map((lesson) => ({ id: lesson.id }));
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lesson = getLesson(id);

  if (!lesson) {
    notFound();
  }

  const { prev, next } = getNeighbours(lesson.id);

  return <LessonView lesson={lesson} prev={prev} next={next} />;
}
