import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";

/** Shared layout for About, Contact, Disclaimer and Privacy Policy. */
export function InfoPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <>
      <main className="page-enter w-full flex-1 px-4 pt-8 sm:px-6 sm:pt-10 lg:px-10">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-10">
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h1>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground sm:text-base">{intro}</p>
          <div className="mt-8 max-w-3xl space-y-8">{children}</div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

export function InfoSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-lg font-bold tracking-tight text-foreground">{heading}</h2>
      <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base [&_a]:font-semibold [&_a]:text-primary [&_a]:underline-offset-2 hover:[&_a]:underline [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}
