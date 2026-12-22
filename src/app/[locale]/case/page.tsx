import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseCopy } from "../../../cases/copy";
import { CaseIntake } from "../../../components/case-intake";
import { Shell } from "../../../components/shell";
import { getLocale } from "../../../content";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = getLocale((await params).locale);
  if (!locale) notFound();
  const text = caseCopy[locale];
  return {
    title: text.publicTitle,
    description: text.publicIntro,
    referrer: "no-referrer",
  };
}

export default async function CasePage({ params }: Props) {
  const locale = getLocale((await params).locale);
  if (!locale) notFound();
  const text = caseCopy[locale];
  return <Shell locale={locale} help casePage>
    <section className="shell help-intro">
      <Link className="text-link back-link" href={"/" + locale + "/help"}><span aria-hidden="true">←</span>{text.guide}</Link>
      <h1>{text.publicTitle}</h1>
      <p>{text.publicIntro}</p>
      <p><a className="button button-outline" href="#channel-heading">{locale === "zh" ? "直接按事件选择机构" : "Find an organization"} <span aria-hidden="true">↓</span></a></p>
    </section>
    <CaseIntake locale={locale} />
  </Shell>;
}
