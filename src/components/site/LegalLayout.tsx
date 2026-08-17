import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { MobileStickyCta } from "./MobileStickyCta";

interface Props {
  title: string;
  updated: string;
  children: ReactNode;
}

export function LegalLayout({ title, updated, children }: Props) {
  return (
    <div className="bg-paper text-ink">
      <SiteHeader variant="solid" />
      <div className="mx-auto max-w-3xl px-6 pb-24 pt-40 lg:px-8">
        <div className="eyebrow">Legal</div>
        <h1 className="mt-4 font-display text-4xl md:text-5xl">{title}</h1>
        <p className="mt-3 text-sm text-muted-ink">Last updated: {updated}</p>

        <article className="legal-prose mt-10">{children}</article>
      </div>
      <SiteFooter />
      <MobileStickyCta />

      <style>{`
        .legal-prose h2 { font-family: 'Fraunces', serif; font-size: 1.5rem; margin-top: 2.5rem; margin-bottom: 0.75rem; color: var(--ink); }
        .legal-prose h3 { font-family: 'Fraunces', serif; font-size: 1.15rem; margin-top: 1.75rem; margin-bottom: 0.5rem; color: var(--ink); }
        .legal-prose p, .legal-prose li { color: rgba(11,11,12,0.78); line-height: 1.7; font-size: 0.98rem; }
        .legal-prose p { margin-bottom: 1rem; }
        .legal-prose ul { list-style: disc; padding-left: 1.4rem; margin-bottom: 1rem; }
        .legal-prose li { margin-bottom: 0.4rem; }
        .legal-prose strong { color: var(--ink); }
      `}</style>
    </div>
  );
}
