import type { Locale } from "../content";
import { getResources, helpCopy } from "../help-content";
import { caseCopy } from "./copy";
import type { CaseInput, Draft } from "./model";

export type DraftContext = Pick<CaseInput, "location" | "incident" | "need"> & { agency: string };

export const defaultDraftContext: DraftContext = { location: "nyc", incident: "bias", need: "unsure", agency: "cchr" };

const subjects: Record<string, Record<Locale, string>> = {
  heart: { zh: "向 HEART 咨询反亚裔事件的支持与转介", en: "Request to HEART for support after an anti-Asian incident" },
  cchr: { zh: "咨询纽约市人权委员会的投诉受理流程", en: "Request for NYC Commission on Human Rights intake guidance" },
  report: { zh: "向 Stop AAPI Hate 补充偏见事件记录", en: "Incident account for Stop AAPI Hate" },
  doj: { zh: "咨询美国司法部指引中的仇恨犯罪报告流程", en: "Request for guidance on reporting a suspected hate crime" },
  civil: { zh: "向美国司法部民权司咨询报告民权问题", en: "Request for DOJ Civil Rights Division reporting guidance" },
  eeoc: { zh: "向 EEOC 咨询就业歧视的申诉流程", en: "Request for EEOC employment discrimination intake guidance" },
  hud: { zh: "向 HUD 咨询住房歧视的报告流程", en: "Request for HUD housing discrimination reporting guidance" },
  ocr: { zh: "向教育部民权办公室咨询教育歧视投诉", en: "Request for OCR education discrimination complaint guidance" },
  local: { zh: "向当地机构咨询事件报告和支持渠道", en: "Request for local incident reporting and support guidance" },
};

export function draftSubject(agency: string, language: Locale) {
  return Object.prototype.hasOwnProperty.call(subjects, agency) ? subjects[agency][language] : subjects.local[language];
}

function draftText(language: Locale, { location, incident, need, agency }: DraftContext, summary: string) {
  const text = helpCopy[language];
  const resource = getResources(language, location, incident).find((item) => item.key === agency);
  const recipient = resource?.name ?? (language === "zh" ? "所在地相关机构" : "The appropriate organization in my area");
  const place = text.locations[location];
  const kind = text.incidents[incident];
  const request = caseCopy[language].needs[need];

  if (language === "zh") return [
    "致 " + recipient + "：",
    "您好，我想咨询以下事件的处理渠道。",
    "事件发生地区：" + place + "\n事件类型：" + kind + "\n希望获得的帮助：" + request,
    summary ? "我核对过的事件摘要（保留原语言）\n" + summary : "事件经过：[写下能确认的事实和大致时间。]",
    "请告知适用的流程，以及我还需要准备哪些材料。",
  ].join("\n\n");

  return [
    "To " + recipient + ",",
    "I am writing to ask for guidance about the incident below.",
    "Location: " + place + "\nIncident type: " + kind + "\nHelp requested: " + request,
    summary ? "My reviewed account (in the original language)\n" + summary : "What happened: [Describe the facts you can confirm and the approximate date.]",
    "Please let me know which process applies and what I should prepare.",
  ].join("\n\n");
}

export function agencyDraft(context: DraftContext, summary: string): Draft {
  return { source: "template", en: draftText("en", context, summary), zh: draftText("zh", context, summary) };
}
