"use client";

import React from "react";

const PROMPTS_BY_CODE: Record<string, { label: string; prompt: string }[]> = {
  "PEC-CSE-311-G": [
    {
      label: "Repeated PYQs",
      prompt: "Summarize Units I–IV most repeated MDU Software Engineering PYQs.",
    },
    {
      label: "Q1 Short Notes",
      prompt: "Give me 6 expected 2.5-mark MDU Q1 short questions with exam-ready answers from Software Engineering.",
    },
    {
      label: "COCOMO Numerical",
      prompt: "Solve a realistic MDU COCOMO Basic model numerical step by step with formulas and mode table.",
    },
  ],
  "PCC-CSE-307-G": [
    {
      label: "0/1 Knapsack DP",
      prompt: "Write a 15-mark MDU answer for 0/1 Knapsack using Dynamic Programming with a DP table example.",
    },
    {
      label: "Master Theorem",
      prompt: "Explain Master Theorem cases with 3 solved MDU exam recurrences.",
    },
    {
      label: "Q1 Short Notes",
      prompt: "Give me 6 expected 2.5-mark Q1 answers from DAA (P vs NP, greedy vs DP, asymptotic notations).",
    },
  ],
  "PCC-CSE-305-G": [
    {
      label: "Pumping Lemma",
      prompt: "Explain Pumping Lemma for Regular Languages with a complete MDU solved example.",
    },
    {
      label: "DFA vs NFA",
      prompt: "Compare DFA vs NFA and explain subset construction in 15-mark MDU format.",
    },
    {
      label: "CNF Conversion",
      prompt: "Show step-by-step steps to convert a CFG into Chomsky Normal Form (CNF).",
    },
  ],
  "PCC-CSE-303-G": [
    {
      label: "OSI vs TCP/IP",
      prompt: "Write a 15-mark MDU comparison of OSI and TCP/IP models with a clean table and protocols per layer.",
    },
    {
      label: "CRC Numerical",
      prompt: "Solve a CRC error-detection numerical step by step using binary division.",
    },
    {
      label: "Dijkstra Routing",
      prompt: "Explain Dijkstra's shortest path algorithm with a step-by-step exam table example.",
    },
  ],
  "ESC-CSE-301-G": [
    {
      label: "8086 Architecture",
      prompt: "Explain 8086 BIU and EU architecture and memory segmentation in 15-mark MDU format.",
    },
    {
      label: "8255 PPI Modes",
      prompt: "Explain 8255 PPI block diagram and control word modes cleanly for MDU exam.",
    },
    {
      label: "Q1 Short Notes",
      prompt: "Give me 6 expected 2.5-mark Q1 answers from Microprocessor 8085/8086.",
    },
  ],
  "PCC-CSE-309-G": [
    {
      label: "Thread Lifecycle",
      prompt: "Explain Java Thread lifecycle with a Mermaid state diagram and code example.",
    },
    {
      label: "JDBC Steps",
      prompt: "Write a 15-mark MDU answer listing the 5–7 steps to connect Java to a database using JDBC with code.",
    },
    {
      label: "Exception Handling",
      prompt: "Explain try-catch-finally, throw vs throws, and custom exceptions in Java.",
    },
  ],
};

export default function QuickPrompts({
  subjectContext,
  onSelect,
}: {
  subjectContext: string;
  onSelect: (prompt: string) => void;
}) {
  const code = subjectContext.split(" ")[0] ?? "PEC-CSE-311-G";
  const prompts = PROMPTS_BY_CODE[code] ?? PROMPTS_BY_CODE["PEC-CSE-311-G"];

  return (
    <div className="flex flex-wrap gap-1.5">
      {prompts.map((item) => (
        <button
          key={item.label}
          type="button"
          onClick={() => onSelect(item.prompt)}
          className="rounded border border-subtle-border bg-light-surface-container-low px-2 py-1 text-[11px] font-semibold text-light-on-surface transition-colors hover:border-ink-border dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface dark:hover:border-dark-outline"
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
