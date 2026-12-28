export type ResourceCategory =
  | "syllabus"
  | "pyq"
  | "rg-solved"
  | "digital-notes"
  | "handwritten-notes"
  | "teacher-resource";

export type FileType = "pdf" | "ppt" | "doc" | "markdown" | "external";

export interface StudyResource {
  id: string;
  title: string;
  category: ResourceCategory;
  units: (1 | 2 | 3 | 4 | "all")[];
  fileUrl: string;
  /** Optional internal viewer route (opens dedicated built-in PDF viewer page in a new tab). */
  viewerPath?: string;
  fileType: FileType;
  sizeLabel?: string;
  year?: number;
  sourceTag?: string;
  highYield?: boolean;
  repeatCount?: number;
  description?: string;
  isPlaceholder?: boolean;
  previewMarkdown?: string;
}

export interface VideoResource {
  id: string;
  title: string;
  channel: string;
  youtubeId: string;
  /** Optional YouTube playlist ID for full-course videoseries embeds. */
  playlistId?: string;
  searchUrl?: string;
  units: (1 | 2 | 3 | 4 | "all")[];
  duration: string;
  language: "Hindi" | "English" | "Hinglish";
  highYield?: boolean;
  description?: string;
  isPlaceholder?: boolean;
}

export interface SyllabusTopic {
  id: string;
  title: string;
  highYield?: boolean;
  /** Number of papers (out of 4 analyzed: 2022–2025) where this topic appeared. */
  askCount?: number;
  /** Exact exam years/questions where this topic appeared (e.g., ["2025", "2024", "2023"]). */
  askedIn?: string[];
  examTip?: string;
}

export interface SyllabusUnit {
  unit: 1 | 2 | 3 | 4;
  title: string;
  shortTitle: string;
  focusSummary: string;
  keyDiagrams: string[];
  topics: SyllabusTopic[];
}

export interface SubjectSyllabus {
  subjectSlug: string;
  subjectName: string;
  courseCode: string;
  category?: string;
  credits?: string;
  university: string;
  semester: string;
  syllabusPdfUrl?: string;
  schemeNote: string;
  objectives?: string[];
  courseOutcomes?: string[];
  examPattern: {
    duration: string;
    totalMarks: number;
    theoryMarks: number;
    internalMarks: number;
    totalQuestions: number;
    attemptQuestions: number;
    patternNotes: string[];
  };
  units: SyllabusUnit[];
  referenceBooks: {
    title: string;
    author: string;
    publisher: string;
  }[];
}

export interface SubjectMeta {
  slug: string;
  name: string;
  shortName: string;
  courseCode: string;
  paperCode: string;
  categoryLabel: string;
  examDate: string;
  examIsoDate: string;
  examTime: string;
  semester: string;
  status: "live" | "coming-soon";
  description: string;
  keywords: string;
  chips: string[];
  resourceTypes: string[];
}

export interface DatesheetEntry {
  id: number;
  date: string;
  isoDate: string;
  time: string;
  syllCode: string;
  subject: string;
  pCode: string;
  branches: string;
  isMySubject?: boolean;
  shortTag?: string;
  subjectSlug?: string;
  isCseCommon?: boolean;
  note?: string;
}

export interface DatesheetData {
  university: string;
  title: string;
  examTime: string;
  centre: string;
  dated: string;
  sourceUrl: string;
  notes: string[];
  entries: DatesheetEntry[];
}

export interface ResourceCategoryMeta {
  id: ResourceCategory | "videos" | "syllabus-tracker";
  label: string;
  shortLabel: string;
  description: string;
}

export const RESOURCE_CATEGORIES: ResourceCategoryMeta[] = [
  {
    id: "syllabus-tracker",
    label: "Syllabus & Exam Pattern",
    shortLabel: "Syllabus",
    description: "Official MDU Units I–IV checklist, exam blueprint, and survival tips.",
  },
  {
    id: "pyq",
    label: "Previous Year Papers (PYQ)",
    shortLabel: "PYQs",
    description: "Year-wise MDU question papers with repeat-frequency tags.",
  },
  {
    id: "rg-solved",
    label: "RG Solved PYQs",
    shortLabel: "RG Solved",
    description: "Exam-ready 15-mark solved answers & authorized RG-style unit question banks.",
  },
  {
    id: "digital-notes",
    label: "Digital Notes & Cheat Sheets",
    shortLabel: "Digital Notes",
    description: "Crisp typed unit summaries, tables, and 2-hour revision sheets.",
  },
  {
    id: "handwritten-notes",
    label: "Handwritten Notes",
    shortLabel: "Handwritten",
    description: "Scanned topper notebooks (not chopped, actually readable) with 2 AM Eye-Saver.",
  },
  {
    id: "teacher-resource",
    label: "Teacher Resources",
    shortLabel: "Teacher Docs",
    description: "College PPTs, lab/assignment sheets, and faculty important-question lists.",
  },
  {
    id: "videos",
    label: "YouTube One-Shots",
    shortLabel: "One-Shots",
    description: "Curated unit-wise crash courses and full-subject exam marathons.",
  },
];
