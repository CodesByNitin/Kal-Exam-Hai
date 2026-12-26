import syllabusSe from "@/data/software-engineering/syllabus.json";
import resourcesSe from "@/data/software-engineering/resources.json";
import videosSe from "@/data/software-engineering/videos.json";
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
};

export function getSubjectBundle(slug: string): SubjectBundle | undefined {
  return BUNDLES[slug];
}

export function getLiveSubjectSlugs(): string[] {
  return Object.keys(BUNDLES);
}
