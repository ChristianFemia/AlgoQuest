import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lessons } from "@/content/lessons";
import { findPublishedLesson } from "@/lib/lesson-registry";
import { LessonTemplate } from "@/components/lessons/lesson-template";
export const dynamicParams = false;
export function generateStaticParams() {
  return lessons
    .filter((lesson) => lesson.reviewStatus === "published")
    .map((lesson) => ({ slug: lesson.slug.split("/") }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const lesson = findPublishedLesson(lessons, (await params).slug.join("/"));
  return {
    title: lesson?.title ?? "Lesson not found",
    description: lesson?.summary,
  };
}
export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const lesson = findPublishedLesson(lessons, (await params).slug.join("/"));
  if (!lesson) notFound();
  return <LessonTemplate lesson={lesson} />;
}
