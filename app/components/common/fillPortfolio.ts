import { contactData, portfolioData, portfolioFormatted } from "./data";

// JSON can't import or use template literals, so it uses {years}, {clients}, {employees},
// {projects} or {google_score} tokens ({{years}} also works), filled here from portfolioData,
// {phone} / {phone_href} for the GS IT phone number and {email} / {email_href} for the email, from contactData.
// {clients_formatted}, {employees_formatted} and {projects_formatted} give the count with
// thousands separators for text, e.g. "Trusted by {clients_formatted}+" → "Trusted by 1,500+".
const values: Record<string, string> = {
  ...portfolioData,
  clients_formatted: portfolioFormatted.clients,
  employees_formatted: portfolioFormatted.employees,
  projects_formatted: portfolioFormatted.projects,
  phone: contactData.phone,
  phone_href: contactData.phoneHref,
  email: contactData.email,
  email_href: contactData.emailHref,
};

export function fillPortfolio<T>(content: T): T {
  return JSON.parse(JSON.stringify(content).replace(/\{\{?(\w+)\}?\}/g, (token, key) => values[key] ?? token));
}
