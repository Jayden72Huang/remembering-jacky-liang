import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseCopy } from "../../cases/copy";
import { common, getLocale, memorial, rallyEnd, urls } from "../../content";
import { DonationSnapshot, MemorialPhoto, PublicMessages } from "../../components/memorial-community";
import { RallyDetails, SolidarityMessage } from "../../components/memorial-interactions";
import { CandleStation } from "../../components/candle-station";
import { Arrow, ExternalLink, Shell } from "../../components/shell";

const eventDates = ["2026-11-25", "2026-12-04", "2026-12-07"];

export default async function MemorialPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = getLocale((await params).locale);
  if (!locale) notFound();

  const text = memorial[locale];
  const facts = text.experiences;
  return <Shell locale={locale}>
    <section className="memorial-hero" aria-labelledby="memorial-name">
      <Image className="hero-station-image" src="/media/simulated-subway-platform.webp"
        alt="" fill sizes="(max-aspect-ratio: 1923/818) 235vh, 100vw" preload />
      <div className="hero-content">
        <MemorialPhoto locale={locale} />
        <h1 id="memorial-name">{text.name}</h1>
        <p className="other-name" lang={locale === "zh" ? "en" : "zh-Hans"}>{text.otherName}</p>
        <CandleStation locale={locale} />
      </div>
      <a href="#timeline" className="hero-scroll" aria-label={text.timeline}><span aria-hidden="true" /></a>
    </section>
    <section className="shell section section-grid timeline-section" id="timeline" aria-labelledby="timeline-title">
      <div className="section-heading">
        <h2 id="timeline-title">{text.timeline}</h2>
        <p>{text.timelineNote}</p>
      </div>
      <div>
        <p className="bio">{text.bio}</p>
        <ol className="timeline">
          {text.events.map((event, index) => <li key={event.date}>
            <time dateTime={eventDates[index]}>{event.date}</time>
            <div>
              <h3>{event.title}</h3>
              <p>{event.description}</p>
              <div className="link-group">
                <ExternalLink href={event.url}>{event.source}</ExternalLink>
                {event.url === urls.ap && <ExternalLink href={urls.nbc}>{text.additionalSource}</ExternalLink>}
              </div>
            </div>
          </li>)}
        </ol>
        <div className="timeline-links link-group">
          <ExternalLink href={urls.statement}>{text.sources}</ExternalLink>
          <ExternalLink href={urls.tip}>{text.tipText}</ExternalLink>
        </div>
      </div>
    </section>
    <section className="shell section section-grid experiences" aria-labelledby="experiences-title">
      <div className="section-heading">
        <h2 id="experiences-title">{facts.title}</h2>
        <p>{facts.intro}</p>
      </div>
      <div className="experience-sources">
        <details className="fold">
          <summary>{facts.survey}</summary>
          <p>{facts.surveyBody}</p>
          <ExternalLink href={urls.pew}>{facts.surveySource}</ExternalLink>
        </details>
        <details className="fold">
          <summary>{facts.records}</summary>
          <p>{facts.recordsBody}</p>
          <ExternalLink href={urls.statCan}>{facts.recordsSource}</ExternalLink>
        </details>
        <p className="experience-note">{facts.note}</p>
      </div>
    </section>
    <PublicMessages locale={locale} />
    <div className="shell section paired family-and-rally">
      <section className="info-panel" aria-labelledby="family-title">
        <h2 id="family-title">{text.familyTitle}</h2>
        <p>{text.familyBody}</p>
        <ExternalLink href={urls.family}>{text.familyLink}</ExternalLink>
        <DonationSnapshot locale={locale} />
      </section>
      <section className="info-panel" aria-labelledby="rally-title">
        <h2 id="rally-title">{text.rallyTitle}</h2>
        <RallyDetails locale={locale} endedOnRequest={Date.now() >= rallyEnd} />
      </section>
    </div>
    <section className="shell section section-grid" aria-labelledby="voice-title">
      <div className="section-heading">
        <h2 id="voice-title">{text.voiceTitle}</h2>
        <p>{text.voiceBody}</p>
      </div>
      <div>
        <SolidarityMessage locale={locale} />
        <div className="link-group contact-links">
          <ExternalLink href={urls.mayor}>{text.mayor}</ExternalLink>
          <ExternalLink href={urls.council}>{text.council}</ExternalLink>
        </div>
      </div>
    </section>
    <section className="shell section help-callout" aria-labelledby="need-help-title">
      <div className="help-callout-copy">
        <h2 id="need-help-title">{common[locale].help}</h2>
        <p>{text.helpBody}</p>
      </div>
      <div className="link-group">
        <Link href={"/" + locale + "/help"} className="button">{text.helpAction}<Arrow /></Link>
        <Link href={"/" + locale + "/case"} className="button button-outline">{caseCopy[locale].draftAction}<Arrow /></Link>
      </div>
    </section>
  </Shell>;
}
