import { Activity, ArrowRight, Compass, RefreshCcw, Wallet } from "lucide-react";

import { cn } from "@/lib/utils";
import { businessChain, cause, hero, situations } from "./content";
import { LandingSections } from "./Sections";
import { Container, CtaButton, FallbackIcon, SiteNav, causeIcons, chainIcons } from "./shared";

const situationIcons = [Compass, Wallet, RefreshCcw, Activity];

/** The chosen design, "Терминал": centred hero over a short chain of icon tiles, warm Ember accent. */
export function VariantA() {
  return (
    <div id="top">
      <SiteNav />

      <section className="pb-24 pt-12 lg:pt-20">
        <Container>
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <h1 className="text-display">
              <span className="block text-muted-foreground">{hero.question}</span>
              <span className="mt-2 block">
                {hero.answerBefore}
                <span className="text-brand-gradient whitespace-nowrap">{hero.answerAccent}</span>
                {hero.answerAfter}
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base text-mist">{hero.lead}</p>
          </div>

          <ol className="relative mx-auto mt-12 grid max-w-3xl grid-cols-6">
            <span
              aria-hidden
              className="absolute inset-x-[8.33%] top-14 h-px bg-linear-to-r from-ice/25 via-brand to-ice/25 sm:top-[60px]"
            />
            {businessChain.map((link, index) => {
              const Icon = chainIcons[index] ?? FallbackIcon;
              return (
                <li key={link.name} className="relative flex min-w-0 flex-col items-center gap-3 pt-8">
                  {link.limit && (
                    <span className="absolute left-1/2 top-0 -translate-x-1/2 whitespace-nowrap rounded-full border border-brand/60 bg-background px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-brand">
                      Ограничение
                    </span>
                  )}
                  <span
                    className={cn(
                      "flex size-12 items-center justify-center rounded-2xl border bg-card sm:size-14",
                      link.limit ? "border-brand shadow-brand" : "border-border",
                    )}
                  >
                    <Icon
                      className={cn("size-5", link.limit ? "text-brand" : "text-ice")}
                      strokeWidth={1.5}
                    />
                  </span>
                  <span
                    className={cn(
                      "text-center text-xs font-medium sm:text-[13px]",
                      link.limit ? "text-brand" : "text-muted-foreground",
                    )}
                  >
                    {link.name}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="mt-12 flex flex-col items-center text-center">
            <CtaButton className="w-full sm:w-fit" />
            <p className="mt-4 max-w-sm text-[13px] text-muted-foreground">{hero.ctaNote}</p>
          </div>

          <dl className="mx-auto mt-16 grid max-w-4xl gap-px overflow-hidden rounded-card bg-border sm:grid-cols-3">
            {hero.facts.map((fact) => (
              <div key={fact.label} className="bg-background p-6 text-center">
                <dt className="text-xs text-muted-foreground">{fact.label}</dt>
                <dd className="mt-2 text-[2.25rem] font-bold leading-none tracking-[-0.06em]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mx-auto mt-14 max-w-3xl text-center">
            <p className="text-heading text-foreground">{hero.method}</p>
            <p className="mt-4 text-base text-muted-foreground">{hero.methodNote}</p>
            <p className="mt-4 text-base text-muted-foreground">{hero.benefit}</p>
          </div>

          <ol className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-3">
            {hero.points.map((point, index) => (
              <li key={point} className="rounded-card bg-card p-6 text-center shadow-halo-soft">
                <span className="text-xs tabular-nums text-brand">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-4 text-base text-mist">{point}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="situations" className="scroll-mt-8 border-t border-border py-24">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-display-sm">{situations.title}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{situations.subtitle}</p>
          </div>
          <div className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-2">
            {situations.cards.map((card, index) => {
              const Icon = situationIcons[index] ?? Compass;
              return (
                <article
                  key={card.title}
                  className="flex flex-col items-center rounded-card bg-card p-6 text-center shadow-halo-soft"
                >
                  <span className="flex size-10 items-center justify-center rounded-md border border-border">
                    <Icon className="size-[18px] text-mist" strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-6 text-lg font-medium leading-snug tracking-tight">{card.title}</h3>
                  <p className="mt-3 text-muted-foreground">{card.text}</p>
                </article>
              );
            })}
          </div>
          <p className="text-heading-lg mx-auto mt-16 max-w-3xl text-center text-mist">
            {situations.outroBefore}
            <span className="text-brand">{situations.outroAccent}</span>
          </p>
        </Container>
      </section>

      <section id="cause" className="scroll-mt-8 border-t border-border py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-display-sm">
              {cause.titleBefore}
              <span className="text-brand-gradient">{cause.titleAccent}</span>
              {cause.titleAfter}
            </h2>
            <div className="mx-auto mt-8 max-w-2xl space-y-4 text-base text-muted-foreground">
              <p>{cause.intro}</p>
              <p className="text-foreground">{cause.relief}</p>
              <p>
                <span className="text-foreground">{cause.thesis}</span> {cause.factors}
              </p>
            </div>
          </div>

          <div className="mt-14 rounded-card bg-card p-6 shadow-halo sm:p-8">
            <p className="text-center text-xs text-muted-foreground">Вся цепочка — от спроса до продаж</p>
            <ol className="mt-6 flex flex-col gap-3 md:flex-row md:items-center">
              {cause.chain.map((step, index) => {
                const flagged = cause.examples.some((example) => example.at === step);
                const Icon = causeIcons[index] ?? FallbackIcon;
                return (
                  <li key={step} className="flex min-w-0 flex-col gap-3 md:flex-1 md:flex-row md:items-center">
                    <span
                      className={cn(
                        "flex h-12 min-w-0 flex-1 items-center justify-center gap-2.5 rounded-full border px-4 text-[15px] font-medium",
                        flagged ? "border-brand text-foreground" : "border-border text-mist",
                      )}
                    >
                      <Icon
                        className={cn("size-[18px] shrink-0", flagged ? "text-ember" : "text-ice")}
                        strokeWidth={1.5}
                      />
                      <span className="truncate">{step}</span>
                    </span>
                    {index < cause.chain.length - 1 && (
                      <ArrowRight
                        className="size-4 shrink-0 rotate-90 self-center text-smoke md:rotate-0"
                        strokeWidth={1.5}
                      />
                    )}
                  </li>
                );
              })}
            </ol>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {cause.examples.map((example) => (
                <div key={example.at} className="rounded-[10px] bg-surface p-5 text-center">
                  <span className="rounded-full border border-brand px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-brand">
                    {example.at}
                  </span>
                  <p className="mt-4 text-base text-mist">{example.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-14 flex max-w-3xl flex-col items-center text-center">
            <p className="text-heading text-foreground">{cause.warning}</p>
            <p className="mt-4 text-base text-muted-foreground">{cause.conclusion}</p>
            <CtaButton className="mt-8 w-full sm:w-fit" />
          </div>
        </Container>
      </section>

      <LandingSections />
    </div>
  );
}
