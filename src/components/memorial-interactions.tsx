"use client";

import { useEffect, useRef, useState } from "react";
import { memorial, rallyEnd, solidarity, urls, type Locale } from "../content";
import { ExternalLink } from "./shell";

export function RallyDetails({ locale, endedOnRequest }: { locale: Locale; endedOnRequest: boolean }) {
  const text = memorial[locale];
  const [ended, setEnded] = useState(endedOnRequest);

  useEffect(() => {
    if (ended) return;
    const timer = window.setTimeout(() => setEnded(true), Math.max(0, rallyEnd - Date.now()));
    return () => window.clearTimeout(timer);
  }, [ended]);

  return <>
    <p>{text.rallyDate}</p>
    <p>{ended ? text.rallyPast : text.rallyUpcoming}</p>
    <ExternalLink href={urls.rally}>{ended ? text.rallyPastLink : text.rallyUpcomingLink}</ExternalLink>
  </>;
}

export function SolidarityMessage({ locale }: { locale: Locale }) {
  const text = memorial[locale];
  const message = useRef<HTMLParagraphElement>(null);
  const [feedback, setFeedback] = useState("");

  async function copyEnglish() {
    try {
      await navigator.clipboard.writeText(solidarity.en);
      setFeedback(text.copied);
    } catch {
      if (message.current) {
        const range = document.createRange();
        range.selectNodeContents(message.current);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setFeedback(text.copyError);
    }
  }

  return <div className="message-panel">
    <div className="message-label">{text.englishMessage}</div>
    <blockquote><p lang="en" ref={message}>{solidarity.en}</p></blockquote>
    <div className="message-label translation-label">{text.chineseMessage}</div>
    <p className="translation" lang="zh-Hans">{solidarity.zh}</p>
    <div className="copy-row">
      <button type="button" className="button button-outline" onClick={copyEnglish}>{text.copy}</button>
      <span role="status">{feedback}</span>
    </div>
  </div>;
}
