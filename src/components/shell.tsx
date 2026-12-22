import { DraftLink } from "./draft-link";
import Link from "next/link";
import type { ReactNode } from "react";
import { common, type Locale } from "../content";

export function Arrow({ external = false }: { external?: boolean }) {
  return <span aria-hidden="true" className="arrow">{external ? "↗" : "→"}</span>;
}

export function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return <a className={className ?? "text-link"} href={href}>{children}<Arrow external /></a>;
}

export function Shell({ locale, help = false, casePage = false, children }: { locale: Locale; help?: boolean; casePage?: boolean; children: ReactNode }) {
  const text = common[locale];
  const route = casePage ? "/case" : help ? "/help" : "";
  return <>
    <a className="skip-link" href="#content">{text.skip}</a>
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="wordmark" href={"/" + locale}><span className="mark" aria-hidden="true" />{text.brand}</Link>
        <nav className="site-nav" aria-label={text.navigation}>
          <Link href={"/" + locale + "#timeline"} aria-label={text.story}>{locale === "zh" ? "生平" : "His life"}</Link>
          <Link href={"/" + locale + "/help"} aria-current={help && !casePage ? "page" : undefined}>{locale === "zh" ? "查找帮助" : "Get help"}</Link>
          <DraftLink locale={locale} current={casePage}>{locale === "zh" ? "起草申诉" : "Draft a complaint"}</DraftLink>
        </nav>
        <nav className="languages" aria-label={text.language}>
          <Link href={"/zh" + route} hrefLang="zh-Hans" lang="zh-Hans" aria-current={locale === "zh" ? "page" : undefined}>中文</Link>
          <Link href={"/en" + route} hrefLang="en" lang="en" aria-label="English" aria-current={locale === "en" ? "page" : undefined}>EN</Link>
        </nav>
      </div>
    </header>
    <main id="content" tabIndex={-1}>{children}</main>
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p><span className="mark" aria-hidden="true" />{text.independent}</p>
        <p>{text.privacy}</p>
      </div>
    </footer>
  </>;
}
