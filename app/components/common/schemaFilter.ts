// Breadcrumb schema is hidden on every page for now. Set to true to show it again.
const SHOW_BREADCRUMB_SCHEMA = false;

const isBreadcrumb = (v: unknown) => !!v && typeof v === "object" && (v as Record<string, unknown>)["@type"] === "BreadcrumbList";

// Pass as the second argument of JSON.stringify when printing JSON-LD: leaves out BreadcrumbList items
// and the WebPage "breadcrumb" field that points to them. Everything else is printed unchanged.
export const schemaFilter = (key: string, value: unknown) => {
  if (SHOW_BREADCRUMB_SCHEMA) return value;
  if (key === "breadcrumb") return undefined;
  return Array.isArray(value) ? value.filter((v) => !isBreadcrumb(v)) : value;
};
