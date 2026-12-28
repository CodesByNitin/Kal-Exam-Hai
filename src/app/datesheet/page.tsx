import React from "react";
import type { Metadata } from "next";
import datesheetJson from "@/data/datesheet.json";
import DatesheetClient from "@/components/DatesheetClient";
import type { DatesheetData } from "@/types/study";

export const metadata: Metadata = {
  title: "MDU B.Tech 5th Sem Datesheet (Dec-2026) — Kal Exam Hai",
  description:
    "Complete verified 110-paper theory datesheet for MDU Rohtak B.Tech 5th Sem (G-Scheme) Dec-2026 examinations. Filter by your 6 subjects (SE, MP, FLA, CN, DAA, Java), branch, or date, download admit card, or print.",
};

export default function DatesheetPage() {
  return <DatesheetClient data={datesheetJson as DatesheetData} />;
}
