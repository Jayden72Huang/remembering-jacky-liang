"use client";

import { useDraftNavigation } from "./draft-link";
import { useEffect, useState } from "react";
import { caseCopy } from "../cases/copy";
import { agencyDraft, defaultDraftContext, type DraftContext } from "../cases/draft-context";
import { safeSummary, type Draft, type CaseInput } from "../cases/model";
import type { Locale } from "../content";
import { ChannelPlanner } from "./channel-planner";
import { helpCopy } from "../help-content";

type Copy = (typeof caseCopy)[Locale];

export function CaseIntake({ locale }: { locale: Locale }) {
  const text = caseCopy[locale];
  const help = helpCopy[locale];
  const [emergencyLocation, setEmergencyLocation] = useState<CaseInput["location"]>("nyc");
  const [draftContext, setDraftContext] = useState<DraftContext>(defaultDraftContext);
  const [reviewedSummary, setReviewedSummary] = useState("");
  const [draftEdit, setDraftEdit] = useState<{ context: string; value: Draft }>();
  const [selection, setSelection] = useState<Pick<CaseInput, "location" | "incident" | "need">>();
  const transfer = useDraftNavigation();
  useEffect(() => {
    const filters = transfer.current.pending;
    if (!filters) return;
    delete transfer.current.pending;
    setSelection({ ...filters, need: "unsure" });
    setEmergencyLocation(filters.location);
  }, [transfer]);

  const abroad = emergencyLocation === "abroad";
  const contextKey = JSON.stringify(draftContext);
  const draft = draftEdit?.context === contextKey ? draftEdit.value : agencyDraft(draftContext, reviewedSummary);

  function editDraft(value: Draft) { setDraftEdit({ context: contextKey, value }); }

  function useSummary(summary: string) {
    setReviewedSummary(summary);
    setDraftEdit(undefined);
  }
  return <>
    <section className="shell emergency" aria-labelledby="case-urgent">
      <span className="emergency-mark" aria-hidden="true">!</span>
      <div aria-live="polite">
        <h2 id="case-urgent">{help.urgent}</h2>
        <p>{abroad ? help.abroadEmergency : <>{help.usEmergency} <a href="tel:911">911</a>{locale === "zh" ? "。在美国境外，请拨打当地紧急电话。" : ". Outside the U.S., call your local emergency number."}</>}</p>
      </div>
    </section>
    <div className="shell case-body">
      <p className="case-notice" role="status">{text.closed}</p>
      <section className="case-panel" aria-labelledby="privacy-heading">
        <h2 id="privacy-heading">{text.privacy}</h2>
        <p>{text.limited}</p>
        <p>{text.deliveryPrivacy}</p>
      </section>
      <ChannelPlanner key={selection ? JSON.stringify(selection) : "direct"} locale={locale} draft={draft} selection={selection} onLocationChange={setEmergencyLocation} onContextChange={setDraftContext} onEdit={editDraft} />
      <DraftEditor text={text} draft={draft} setDraft={editDraft} useSummary={useSummary} />
    </div>
  </>;
}

function DraftEditor({ text, draft, setDraft, useSummary }: { text: Copy; draft: Draft; setDraft: (value: Draft) => void; useSummary: (summary: string) => void }) {
  const [summary, setSummary] = useState("");
  const [localConsent, setLocalConsent] = useState(false);
  const [feedback, setFeedback] = useState("");

  function fillLocal() {
    if (!localConsent) return;
    const clean = safeSummary(summary, 650);
    if (!clean) { setFeedback(text.errors.invalid); return; }
    useSummary(clean);
    setFeedback(text.localReady);
  }

  return <section className="case-panel" aria-labelledby="draft-title">
    <h2 id="draft-title">{text.draftTitle}</h2>
    <p>{text.draftBody}</p>
    <p className="sensitive">{text.limited}</p>
    <div className="case-form">
      <label>{text.summary}
        <textarea rows={4} required minLength={10} maxLength={650} value={summary} autoComplete="off"
          onChange={(event) => { setSummary(event.target.value); setLocalConsent(false); }} />
      </label>
      <label className="case-check"><input type="checkbox" checked={localConsent} onChange={(event) => setLocalConsent(event.target.checked)} />{text.localConfirm}</label>
      <button className="button button-outline" type="button" disabled={!localConsent} onClick={fillLocal}>{text.localDraft}</button>
      <div className="link-group">
        <button className="button button-outline" type="button" onClick={() => { useSummary(""); setLocalConsent(false); setFeedback(""); }}>{text.template}</button>
      </div>
      <p role="status">{feedback}</p>
    </div>
    <div className="case-form case-fields">
      <label>{text.draftEn}<textarea lang="en" rows={9} value={draft.en} onChange={(event) => setDraft({ ...draft, en: event.target.value })} /></label>
      <label>{text.draftZh}<textarea lang="zh-Hans" rows={9} value={draft.zh} onChange={(event) => setDraft({ ...draft, zh: event.target.value })} /></label>
    </div>
    <a href="#delivery" className="text-link">{text === caseCopy.zh ? "返回正文，复制或下载" : "Return to copy or download"} <span aria-hidden="true">↑</span></a>
  </section>;
}
