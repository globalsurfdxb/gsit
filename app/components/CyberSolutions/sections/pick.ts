import type { CyberSolutionContent, Section } from "../types";

export type SectionOf<T extends Section["type"]> = Extract<Section, { type: T }>;

// One section of a page's data, by position, checked against the type the page expects there
// (a mismatch means data.ts and the page's Index.tsx are out of step)
// page: a full CyberSolutionPage, or its content only (CyberSolutionContent)
export function section<T extends Section["type"]>(page: CyberSolutionContent, index: number, type: T): SectionOf<T> {
  const s = page.sections[index];
  if (s?.type !== type) throw new Error(`${page.slug}: section ${index} is "${s?.type}", expected "${type}"`);
  return s as SectionOf<T>;
}
