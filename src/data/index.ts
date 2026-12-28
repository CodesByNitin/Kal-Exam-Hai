import syllabusSe from "@/data/software-engineering/syllabus.json";
import resourcesSe from "@/data/software-engineering/resources.json";
import videosSe from "@/data/software-engineering/videos.json";

import syllabusMp from "@/data/microprocessor/syllabus.json";
import resourcesMp from "@/data/microprocessor/resources.json";
import videosMp from "@/data/microprocessor/videos.json";

import syllabusFla from "@/data/formal-languages-automata/syllabus.json";
import resourcesFla from "@/data/formal-languages-automata/resources.json";
import videosFla from "@/data/formal-languages-automata/videos.json";

import syllabusCn from "@/data/computer-networks/syllabus.json";
import resourcesCn from "@/data/computer-networks/resources.json";
import videosCn from "@/data/computer-networks/videos.json";

import syllabusDaa from "@/data/design-analysis-algorithms/syllabus.json";
import resourcesDaa from "@/data/design-analysis-algorithms/resources.json";
import videosDaa from "@/data/design-analysis-algorithms/videos.json";

import syllabusJava from "@/data/programming-in-java/syllabus.json";
import resourcesJava from "@/data/programming-in-java/resources.json";
import videosJava from "@/data/programming-in-java/videos.json";

import type { StudyResource, SubjectSyllabus, VideoResource } from "@/types/study";

export interface SubjectBundle {
  syllabus: SubjectSyllabus;
  resources: StudyResource[];
  videos: VideoResource[];
}

const BUNDLES: Record<string, SubjectBundle> = {
  "software-engineering": {
    syllabus: syllabusSe as SubjectSyllabus,
    resources: resourcesSe as StudyResource[],
    videos: videosSe as VideoResource[],
  },
  microprocessor: {
    syllabus: syllabusMp as SubjectSyllabus,
    resources: resourcesMp as StudyResource[],
    videos: videosMp as VideoResource[],
  },
  "formal-languages-automata": {
    syllabus: syllabusFla as SubjectSyllabus,
    resources: resourcesFla as StudyResource[],
    videos: videosFla as VideoResource[],
  },
  "computer-networks": {
    syllabus: syllabusCn as SubjectSyllabus,
    resources: resourcesCn as StudyResource[],
    videos: videosCn as VideoResource[],
  },
  "design-analysis-algorithms": {
    syllabus: syllabusDaa as SubjectSyllabus,
    resources: resourcesDaa as StudyResource[],
    videos: videosDaa as VideoResource[],
  },
  "programming-in-java": {
    syllabus: syllabusJava as SubjectSyllabus,
    resources: resourcesJava as StudyResource[],
    videos: videosJava as VideoResource[],
  },
};

export function getSubjectBundle(slug: string): SubjectBundle | undefined {
  return BUNDLES[slug];
}

export function getLiveSubjectSlugs(): string[] {
  return Object.keys(BUNDLES);
}

export function getAllLiveBundles(): { slug: string; bundle: SubjectBundle }[] {
  return Object.entries(BUNDLES).map(([slug, bundle]) => ({ slug, bundle }));
}
