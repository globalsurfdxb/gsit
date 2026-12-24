import type { CyberPageData, Section, SectionOf } from "./types";

// A page's section by its id, checked to be the kind its Index renders it as.
// A wrong id or kind fails the build of that page instead of silently leaving the section out.
export function section<T extends Section["type"]>(data: CyberPageData, id: string, type: T): SectionOf<T> {
  const s = data.sections.find((x) => x.id === id);
  if (!s || s.type !== type) throw new Error(`${data.slug}: no "${type}" section with id "${id}"`);
  return s as SectionOf<T>;
}
