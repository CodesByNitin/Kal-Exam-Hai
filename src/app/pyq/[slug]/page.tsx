import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import pyqsJson from "@/data/software-engineering/pyqs.json";
import PyqViewerClient, { type PyqPaper } from "@/components/PyqViewerClient";

const PAPERS = pyqsJson as PyqPaper[];

export function generateStaticParams() {
  return PAPERS.map((paper) => ({ slug: paper.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const paper = PAPERS.find((p) => p.slug === slug);
  if (!paper) return { title: "PYQ Not Found — Kal Exam Hai" };
  return {
    title: `${paper.subjectName} ${paper.examSession} PYQ (${paper.paperCode}) — Kal Exam Hai`,
    description: `MDU B.Tech CSE 5th Sem ${paper.subjectName} ${paper.examSession} question paper (${paper.courseCode}, P. Code ${paper.paperCode}) with built-in PDF viewer, 2 AM Eye-Saver, and AI-solvable text view.`,
  };
}

export default async function PyqViewerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const paper = PAPERS.find((p) => p.slug === slug);

  if (!paper) {
    notFound();
  }

  return (
    <PyqViewerClient
      paper={paper}
      allPapers={PAPERS.map((p) => ({
        slug: p.slug,
        year: p.year,
        examSession: p.examSession,
      }))}
    />
  );
}
