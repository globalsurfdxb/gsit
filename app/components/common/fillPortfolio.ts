import { contactData, portfolioData } from "./data";

// JSON can't import or use template literals, so it uses {years}, {clients}, {employees},
// {projects} or {google_score} tokens ({{years}} also works), filled here from portfolioData,
// and {phone} / {phone_href} for the GS IT phone number from contactData
const values: Record<string, string> = {
  ...portfolioData,
  phone: contactData.phone,
  phone_href: contactData.phoneHref,
};

export function fillPortfolio<T>(content: T): T {
  return JSON.parse(JSON.stringify(content).replace(/\{\{?(\w+)\}?\}/g, (token, key) => values[key] ?? token));
}
