import type { SubjectMeta } from "@/types/study";

export const SUBJECTS: SubjectMeta[] = [
  {
    slug: "software-engineering",
    name: "Software Engineering",
    shortName: "SE",
    courseCode: "PEC-CSE-311-G",
    paperCode: "3232",
    categoryLabel: "Elective I",
    examDate: "01 Jan 2027",
    examIsoDate: "2027-01-01",
    examTime: "09:30 AM – 12:30 PM",
    semester: "5th Semester",
    status: "live",
    description:
      "Waterfall & Spiral SDLC, SRS & DFD modeling, COCOMO estimation, cyclomatic complexity, and black-box/white-box testing.",
    keywords:
      "software engineering se pec-cse-311-g 3232 sdlc agile waterfall spiral cocomo dfd srs er testing black box white box sqa iso 9000 case scm",
    chips: ["Unit I–IV Live", "Formula Sheet", "PYQ Slots", "One-Shots"],
    resourceTypes: ["syllabus", "pyq", "rg", "digital", "handwritten", "teacher", "oneshot"],
  },
  {
    slug: "microprocessor",
    name: "Microprocessor",
    shortName: "MP",
    courseCode: "ESC-CSE-301-G",
    paperCode: "3227",
    categoryLabel: "Engg Sci",
    examDate: "05 Jan 2027",
    examIsoDate: "2027-01-05",
    examTime: "09:30 AM – 12:30 PM",
    semester: "5th Semester",
    status: "live",
    description:
      "8085 & 8086 architecture, pin diagrams, timing diagrams, memory segmentation, 8255 PPI interfacing, and DMA controller.",
    keywords:
      "microprocessor mp esc-cse-301-g 3227 8085 8086 pin diagram addressing modes 8255 ppi interrupts dma",
    chips: ["Digital Notes", "Handwritten", "Playlist", "Syllabus PDF"],
    resourceTypes: ["syllabus", "pyq", "rg", "digital", "handwritten", "teacher", "oneshot"],
  },
  {
    slug: "formal-languages-automata",
    name: "Formal Languages & Automata",
    shortName: "FLA",
    courseCode: "PCC-CSE-305-G",
    paperCode: "3229",
    categoryLabel: "Core",
    examDate: "08 Jan 2027",
    examIsoDate: "2027-01-08",
    examTime: "09:30 AM – 12:30 PM",
    semester: "5th Semester",
    status: "live",
    description:
      "DFA/NFA minimization, Mealy & Moore machines, Pumping Lemma, CNF/GNF normal forms, Pushdown Automata, and Turing Machines.",
    keywords:
      "formal languages automata fla toc pcc-cse-305-g 3229 dfa nfa pumping lemma cfg pda turing machine chomsky hierarchy",
    chips: ["Handwritten I–IV", "One-Shot", "Playlist", "Syllabus PDF"],
    resourceTypes: ["syllabus", "pyq", "rg", "digital", "handwritten", "teacher", "oneshot"],
  },
  {
    slug: "computer-networks",
    name: "Computer Networks",
    shortName: "CN",
    courseCode: "PCC-CSE-303-G",
    paperCode: "3228",
    categoryLabel: "Core",
    examDate: "11 Jan 2027",
    examIsoDate: "2027-01-11",
    examTime: "09:30 AM – 12:30 PM",
    semester: "5th Semester",
    status: "live",
    description:
      "OSI & TCP/IP layers, framing & CRC, CSMA/CD, IPv4 subnetting, Dijkstra/Bellman-Ford, and TCP congestion control.",
    keywords:
      "computer networks cn pcc-cse-303-g 3228 osi tcp udp subnetting routing sliding window crc csma",
    chips: ["Digital Notes I–IV", "One-Shot", "Playlist", "Syllabus PDF"],
    resourceTypes: ["syllabus", "pyq", "rg", "digital", "handwritten", "teacher", "oneshot"],
  },
  {
    slug: "design-analysis-algorithms",
    name: "Design & Analysis of Algorithms",
    shortName: "DAA",
    courseCode: "PCC-CSE-307-G",
    paperCode: "3230",
    categoryLabel: "Core",
    examDate: "15 Jan 2027",
    examIsoDate: "2027-01-15",
    examTime: "09:30 AM – 12:30 PM",
    semester: "5th Semester",
    status: "live",
    description:
      "Master Theorem, Strassen's matrix, Kruskal/Prim, 0/1 Knapsack DP, N-Queens backtracking, and P vs NP completeness.",
    keywords:
      "design analysis algorithms daa pcc-cse-307-g 3230 dynamic programming greedy knapsack dijkstra backtracking np",
    chips: ["Digital Notes I–IV", "One-Shot", "Playlist", "Syllabus PDF"],
    resourceTypes: ["syllabus", "pyq", "rg", "digital", "handwritten", "teacher", "oneshot"],
  },
  {
    slug: "programming-in-java",
    name: "Programming in Java",
    shortName: "Java",
    courseCode: "PCC-CSE-309-G",
    paperCode: "3231",
    categoryLabel: "Core",
    examDate: "18 Jan 2027",
    examIsoDate: "2027-01-18",
    examTime: "09:30 AM – 12:30 PM",
    semester: "5th Semester",
    status: "live",
    description:
      "JVM internals, inheritance & interfaces, exception handling, multithreading lifecycle, AWT/Swing GUI, and JDBC connectivity.",
    keywords:
      "programming in java pcc-cse-309-g 3231 oops multithreading exception handling swing jdbc collections jvm",
    chips: ["Digital Notes I–IV", "One-Shot", "Syllabus PDF"],
    resourceTypes: ["syllabus", "pyq", "rg", "digital", "handwritten", "teacher", "oneshot"],
  },
];

export function getSubjectBySlug(slug: string): SubjectMeta | undefined {
  return SUBJECTS.find((subject) => subject.slug === slug);
}
