import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLiveSubjectSlugs, getSubjectBundle } from "@/data";
import { getSubjectBySlug } from "@/data/subjects";
import SubjectHubClient from "@/components/SubjectHubClient";

export function generateStaticParams() {
  return getLiveSubjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = getSubjectBySlug(slug);
  if (!meta) return { title: "Subject Not Found — Kal Exam Hai" };
  return {
    title: `${meta.name} (${meta.courseCode}) — Kal Exam Hai`,
    description: meta.description,
  };
}

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bundle = getSubjectBundle(slug);

  if (!bundle) {
    notFound();
  }

  return (
    <SubjectHubClient
      syllabus={bundle.syllabus}
      resources={bundle.resources}
      videos={bundle.videos}
    />
  );
}
