import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { common, getLocale, languages } from "../../content";
import { DraftNavigation } from "../../components/draft-link";
import "../globals.css";

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return languages.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const locale = getLocale((await params).locale);
  if (!locale) notFound();

  return {
    title: { default: common[locale].brand, template: "%s | " + common[locale].brand },
    description: locale === "zh"
      ? "独立公益纪念项目，纪念梁杰财，提供公开资料、家属支持入口及反歧视求助资源。"
      : "An independent memorial for Jacky Jie Cai Liang, with family support and resources for people affected by violence or discrimination.",
    robots: { index: false, follow: false },
  };
}

export default async function RootLayout({ children, params }: Props) {
  const locale = getLocale((await params).locale);
  if (!locale) notFound();

  return <html lang={locale === "zh" ? "zh-Hans" : "en"}><body><DraftNavigation>{children}</DraftNavigation></body></html>;
}
