import type { Metadata } from "next";
import { DraftLink } from "../../../components/draft-link";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseCopy } from "../../../cases/copy";
import { Arrow } from "../../../components/shell";
import { common, getLocale } from "../../../content";
import { HelpDirectory } from "../../../components/help-directory";
import { Shell } from "../../../components/shell";
import { helpCopy } from "../../../help-content";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = getLocale((await params).locale);
  if (!locale) notFound();
  return { title: common[locale].help, description: helpCopy[locale].intro };
}

export default async function HelpPage({ params }: Props) {
  const locale = getLocale((await params).locale);
  if (!locale) notFound();

  return <Shell locale={locale} help>
    <section className="shell help-intro" aria-labelledby="help-title">
      <Link className="text-link back-link" href={"/" + locale}><span aria-hidden="true">←</span>{common[locale].home}</Link>
      <h1 id="help-title">{common[locale].help}</h1>
      <p>{helpCopy[locale].intro}</p>
    </section>
    <section className="shell help-callout case-entry">
      <div><h2>{caseCopy[locale].publicTitle}</h2><p>{caseCopy[locale].publicIntro}</p></div>
      <DraftLink className="button" locale={locale}>{caseCopy[locale].draftAction}<Arrow /></DraftLink>
    </section>
    <HelpDirectory locale={locale} />
  </Shell>;
}
