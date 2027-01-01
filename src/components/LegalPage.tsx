import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteLayout } from "./SiteLayout";

type LegalPageProps = {
  title: string;
  description: string;
  /** Custom banner above the text. Pass null to show no banner, omit for the draft notice. */
  notice?: ReactNode | null;
  children: ReactNode;
};

const draftNotice = (
  <>
    <strong>Návrh k potvrzení provozovatelem.</strong> Tento text zatím není schváleným právním
    dokumentem. Konkrétní smluvní podmínky a pravidla uchovávání údajů je potřeba doplnit a ověřit
    před zveřejněním.
  </>
);

export function LegalPage({ title, description, notice, children }: LegalPageProps) {
  const banner = notice === undefined ? draftNotice : notice;

  return (
    <SiteLayout>
      <header className="bg-navy px-6 py-16 text-primary-foreground lg:px-12 lg:py-24">
        <div className="mx-auto max-w-4xl">
          <span className="mb-5 inline-block rounded bg-gold/20 px-3 py-1 text-xs font-bold uppercase tracking-widest text-gold">
            Právní informace
          </span>
          <h1 className="mb-5 text-4xl font-bold leading-tight lg:text-5xl">{title}</h1>
          <p className="max-w-2xl leading-relaxed text-primary-foreground/70">{description}</p>
        </div>
      </header>
      <article className="mx-auto w-full max-w-4xl px-6 py-12 lg:py-16">
        {banner ? (
          <div className="mb-10 rounded-xl border border-gold/30 bg-gold/10 p-5 text-sm leading-relaxed">
            {banner}
          </div>
        ) : null}
        <div className="space-y-10 text-sm leading-7 text-muted-foreground [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-foreground [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-foreground [&_p+p]:mt-3 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-gold [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5">
          {children}
        </div>
        <Link
          to="/"
          className="mt-12 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-gold"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> Zpět na úvod
        </Link>
      </article>
    </SiteLayout>
  );
}
