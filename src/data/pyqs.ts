import pyqsSe from "@/data/software-engineering/pyqs.json";
import pyqsMp from "@/data/microprocessor/pyqs.json";
import pyqsFla from "@/data/formal-languages-automata/pyqs.json";
import pyqsCn from "@/data/computer-networks/pyqs.json";
import pyqsDaa from "@/data/design-analysis-algorithms/pyqs.json";
import pyqsJava from "@/data/programming-in-java/pyqs.json";
import type { PyqPaper } from "@/components/PyqViewerClient";

export const ALL_PYQS: PyqPaper[] = [
  ...(pyqsSe as PyqPaper[]),
  ...(pyqsMp as PyqPaper[]),
  ...(pyqsFla as PyqPaper[]),
  ...(pyqsCn as PyqPaper[]),
  ...(pyqsDaa as PyqPaper[]),
  ...(pyqsJava as PyqPaper[]),
];

export function getPyqBySlug(slug: string): PyqPaper | undefined {
  return ALL_PYQS.find((p) => p.slug === slug);
}

export function getPyqsBySubject(subjectSlug: string): PyqPaper[] {
  return ALL_PYQS.filter((p) => p.subjectSlug === subjectSlug).sort(
    (a, b) => b.year - a.year
  );
}
