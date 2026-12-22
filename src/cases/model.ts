import { type Locale } from "../content";
import { getResources, helpCopy, incidents, locations } from "../help-content";

export const needs = ["guide", "complaint", "support", "unsure"] as const;

export type CaseInput = {
  location: (typeof locations)[number];
  incident: (typeof incidents)[number];
  need: (typeof needs)[number];
};

export type Draft = { zh: string; en: string; source: "template" };

export function safeSummary(value: unknown, max: number) {
  if (typeof value !== "string") return null;
  const text = value.trim().replace(/\r\n?/g, "\n");
  if (text.length < 10 || text.length > max || /[\x00-\x08\x0b-\x1f\x7f]/.test(text)) return null;
  if (/@|https?:\/\/|www\.|(?:\+?\d[\d ().-]{7,}\d)|\b\d{1,6} +[\p{L} .'-]{2,32} +(st(?:reet)?|av(?:e|enue)?|rd|road|blvd|boulevard|lane|drive|apt)\b|\d{1,5}号(?:楼|室|栋)?/iu.test(text)) return null;
  return text;
}

export function recommend(locale: Locale, location: CaseInput["location"], incident: CaseInput["incident"], need: CaseInput["need"]) {
  const directions = helpCopy[locale];
  const resources = getResources(locale, location, incident);
  const specialist = { violence: "doj", bias: location === "nyc" ? "cchr" : "report", work: "eeoc", housing: "hud", school: "ocr", other: "civil" }[incident];
  const preferred = (item: (typeof resources)[number]) => need === "guide"
    ? item.purpose === "record" || item.purpose === "crime"
    : need === "unsure" ? item.key === specialist : item.purpose === need;
  const rank = (item: (typeof resources)[number]) => (preferred(item) ? 0 : 2) + (item.key === specialist ? 0 : 1);
  const prioritized = resources.sort((first, second) => rank(first) - rank(second));
  return {
    next: location === "abroad" ? directions.abroadNotes[incident] : directions.steps[incident],
    resources: prioritized,
  };
}
