"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { channelGuide, heartEmail, heartSource, ocrEmail } from "../cases/channels";
import { draftSubject, type DraftContext } from "../cases/draft-context";
import { needs, recommend, type CaseInput, type Draft } from "../cases/model";
import type { Locale } from "../content";
import { helpCopy, incidents, locations } from "../help-content";
import { ExternalLink } from "./shell";

const labels = {
  zh: {
    title: "选择受理机构",
    intro: "选择地区和事件类型，查看对应渠道。更改选项会切换草稿，请先保存修改。",
    pick: "选择机构", next: "下一步与官方入口", draft: "填写摘要或中英对照编辑",
    kind: "希望得到的帮助", to: "收件地址", subject: "主题", body: "准备递交的正文",
    language: "拟递交的草稿语言",
    copy: "复制正文", download: "下载草稿", copied: "正文已复制。", manual: "请选择正文后手动复制。",
    ready: "已准备可编辑的草稿。", official: "打开官方入口", opened: "已打开官方入口。请在机构页面完成递交。",
    email: "在我的邮箱中打开草稿", mailOpened: "请在自己的邮箱中检查并自行发送。如果邮箱未打开，可以复制正文。",
    long: "正文过长，邮箱只预填收件地址与主题。请复制正文后粘贴。",
  },
  en: {
    title: "Find an organization",
    intro: "Changing your selection switches drafts. Save any edits first.",
    pick: "Choose an organization", next: "Next steps and official channel", draft: "Add a summary or edit both languages",
    kind: "What help do you need?", to: "Recipient", subject: "Subject", body: "Message to submit",
    language: "Draft language for submission",
    copy: "Copy message", download: "Download draft", copied: "Message copied.", manual: "Select and copy the message manually.",
    ready: "The editable draft is ready.", official: "Open the official channel", opened: "Official channel opened. Complete the submission with the organization.",
    email: "Open a draft in my email app", mailOpened: "Review and send from your own email app. If it did not open, copy the message instead.",
    long: "Only the recipient and subject fit in the email link. Copy and paste the message body.",
  },
} as const;


function downloadMessage(subject: string, body: string, recipient?: string) {
  const text = (recipient ? "To: " + recipient + "\n" : "") + "Subject: " + subject + "\n\n" + body;
  const href = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = href;
  link.download = "memorial-draft.txt";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(href), 1000);
}

export function ChannelPlanner({ locale, draft, selection, onLocationChange, onContextChange, onEdit }: {
  locale: Locale;
  draft: Draft;
  selection?: Pick<CaseInput, "location" | "incident" | "need">;
  onLocationChange: (location: CaseInput["location"]) => void;
  onContextChange: (context: DraftContext) => void;
  onEdit: (value: Draft) => void;
}) {
  const text = labels[locale];
  const helplabel = helpCopy[locale];
  const [location, setLocation] = useState<CaseInput["location"]>(selection?.location ?? "nyc");
  const [incident, setIncident] = useState<CaseInput["incident"]>(selection?.incident ?? "bias");
  const [need, setNeed] = useState<CaseInput["need"]>(selection?.need ?? "unsure");
  const [agency, setAgency] = useState("");
  const [subjects, setSubjects] = useState<Record<string, string>>({});
  const [draftLanguage, setDraftLanguage] = useState<Locale>("en");
  const [message, setMessage] = useState("");
  const { resources, next } = recommend(locale, location, incident, need);
  const selected = resources.find((item) => item.key === agency) ?? resources[0];
  const heart = selected?.key === "heart";
  const chosenAgency = selected?.key ?? "local";
  const subjectKey = chosenAgency + ":" + draftLanguage;
  const subject = subjects[subjectKey] ?? draftSubject(chosenAgency, draftLanguage);
  const body = draft[draftLanguage];
  const address = heart ? heartEmail : selected?.key === "ocr" ? ocrEmail : undefined;
  const emailBase = "mailto:" + (address ?? "") + "?subject=" + encodeURIComponent(subject);
  const emailWithText = emailBase + "&body=" + encodeURIComponent(body);
  const long = emailWithText.length > 1600;

  useEffect(() => {
    onContextChange({ location, incident, need, agency: chosenAgency });
  }, [location, incident, need, chosenAgency, onContextChange]);

  function clearFeedback() {
    setMessage("");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(body);
      setMessage(text.copied);
    } catch {
      setMessage(text.manual);
    }
  }

  function openEmail(event: MouseEvent<HTMLAnchorElement>) {
    if (!subject.trim()) {
      event.preventDefault();
      setMessage(locale === "zh" ? "请先填写邮件主题。" : "Enter an email subject first.");
      return;
    }
    setMessage(long ? text.long : text.mailOpened);
  }

  return <section className="case-panel channel-planner" aria-labelledby="channel-heading">
    <h2 id="channel-heading">{text.title}</h2>
    <p>{text.intro}</p>
    <div className="case-form case-fields">
      <label>{helplabel.locationLabel}<select value={location} name="planner-location" onChange={(event) => {
        const value = locations.find((key) => key === event.target.value);
        if (value) { setLocation(value); onLocationChange(value); setAgency(""); clearFeedback(); }
      }}>{locations.map((value) => <option key={value} value={value}>{helplabel.locations[value]}</option>)}</select></label>
      <label>{helplabel.incidentLabel}<select value={incident} name="planner-incident" onChange={(event) => {
        const value = incidents.find((key) => key === event.target.value);
        if (value) { setIncident(value); setAgency(""); clearFeedback(); }
      }}>{incidents.map((value) => <option key={value} value={value}>{helplabel.incidents[value]}</option>)}</select></label>
      <label>{text.kind}<select value={need} name="planner-need" onChange={(event) => {
        const value = needs.find((key) => key === event.target.value);
        if (value) { setNeed(value); setAgency(""); clearFeedback(); }
      }}>{needs.map((value) => <option key={value} value={value}>
        {locale === "zh" ? ({ guide: "记录或报告", complaint: "投诉", support: "支持或转介", unsure: "暂不确定" })[value]
          : ({ guide: "Report or document", complaint: "File a complaint", support: "Find support", unsure: "Unsure" })[value]}
      </option>)}</select></label>
      {selected && <label>{text.pick}<select value={selected.key} name="planner-agency" onChange={(event) => {
        setAgency(event.target.value); clearFeedback();
      }}>{resources.map((value) => <option key={value.key} value={value.key}>{value.name}</option>)}</select></label>}
    </div>
    <h3>{text.next}</h3>
    <p className="channel-instructions">{next}</p>
    {selected && <div className="channel-instructions">
      <p className="purpose">{helplabel.purposes[selected.purpose]} · {selected.name}</p>
      <p>{selected.description}</p>
      <p>{channelGuide(selected.key, locale)}</p>
      <div className="link-group contact-links">
        <a href={selected.href} target="_blank" rel="noopener noreferrer" className="button button-outline" onClick={() => setMessage(text.opened)}>{text.official}<span aria-hidden="true">↗</span></a>
        {selected.key === "ocr" && <a className="text-link" href="#delivery">{text.email} ({ocrEmail})</a>}
        {heart && <ExternalLink href={heartSource}>{locale === "zh" ? "邮箱来源（HEART 官方 PDF）" : "Email source (official HEART PDF)"}</ExternalLink>}
      </div>
    </div>}
    <div id="delivery" className="case-form channel-editor" key={selected?.key ?? "local"}>
      <h3>{locale === "zh" ? "核对申诉草稿" : "Review your draft"}</h3>
      <a className="text-link" href="#draft-title">{text.draft}</a>
      {address && <p>{text.to} <strong>{address}</strong></p>}
      <label>{text.language}<select value={draftLanguage} onChange={(event) => {
        setDraftLanguage(event.target.value === "zh" ? "zh" : "en"); clearFeedback();
      }}><option value="en">English</option><option value="zh">中文</option></select></label>
      <label>{text.subject}<input value={subject} maxLength={150}
        onChange={(event) => { setSubjects({ ...subjects, [subjectKey]: event.target.value }); clearFeedback(); }} /></label>
      <p className="sensitive">{locale === "zh" ? "请勿填写姓名、联系方式、证件号码或其他身份信息。复制或下载后，请妥善保管草稿。" : "Leave out names, contact details, ID numbers and identifying information. Keep any copies or downloads private."}</p>
      <label>{text.body}<textarea className="delivery-body" value={body} rows={7} maxLength={2250}
        onChange={(event) => { onEdit({ ...draft, [draftLanguage]: event.target.value }); clearFeedback(); }} /></label>
      <div className="link-group">
        <button type="button" className="button" onClick={copy}>{text.copy}</button>
        <button type="button" className="button button-outline" onClick={() => downloadMessage(subject, body, address)}>{text.download}</button>
        {address && <a href={long ? emailBase : emailWithText} onClick={openEmail} className="button button-outline">{text.email}</a>}
      </div>
      {address && long && <p>{text.long}</p>}
    </div>
    <p role="status">{message || text.ready}</p>
  </section>;
}
