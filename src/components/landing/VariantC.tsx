import { Check } from "lucide-react";

import { cn } from "@/lib/utils";
import { businessChain, cause, hero, situations } from "./content";
import { LandingSections } from "./Sections";
import { Container, CtaButton, FallbackIcon, SiteNav, causeIcons, chainIcons } from "./shared";

const funnelWidths = ["w-full", "w-[88%]", "w-[76%]", "w-[64%]", "w-[52%]"];

/** Variant C, "Тикер": centred headline, price ticker over a segmented chain, centred funnel, Volt accent. */
export function VariantC() {
  const [duration, price] = hero.facts;

  return (
    <div
      id="top"
      style={{ "--brand": "var(--volt)", "--brand-gradient": "var(--gradient-volt)" } as React.CSSProperties}
    >
      <SiteNav />

      <section className="pb-24 pt-12 lg:pt-20">
        <Container>
          <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
            <h1 className="text-display">
              {hero.question}{" "}
              <span className="text-muted-foreground">
                {hero.answerBefore}
                <span className="text-brand-gradient whitespace-nowrap">{hero.answerAccent}</span>
                {hero.answerAfter}
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-mist">{hero.lead}</p>
            <CtaButton className="mt-8 w-full sm:w-fit" />
            <p className="mt-4 max-w-sm text-[13px] text-muted-foreground">{hero.ctaNote}</p>
          </div>

          <div className="mx-auto mt-14 max-w-4xl rounded-card bg-card p-6 text-center shadow-halo sm:p-10">
            <p className="text-xs text-muted-foreground">Скрининг бизнеса · {price.label.toLowerCase()}</p>
            <p className="mt-3 text-[3.375rem] font-bold leading-none tracking-[-0.07em]">{price.value}</p>
            <p className="mt-3 inline-flex items-center gap-2 text-[15px] font-medium text-growth">
              <span className="size-1.5 rounded-full bg-growth" />
              за {duration.value}
            </p>

            <ol className="mt-10 grid grid-cols-5 gap-1.5 sm:gap-3">
              {businessChain.map((link, index) => {
                const Icon = chainIcons[index] ?? FallbackIcon;
                return (
                  <li key={link.name} className="flex min-w-0 flex-col items-center gap-3">
                    <span
                      className={cn(
                        "h-1 w-full rounded-full",
                        link.limit ? "bg-brand shadow-brand" : "bg-foreground/15",
                      )}
                    />
                    <Icon
                      className={cn("size-5", link.limit ? "text-brand" : "text-mist")}
                      strokeWidth={1.5}
                    />
                    <span
                      className={cn(
                        "text-xs font-medium sm:text-[13px]",
                        link.limit ? "text-foreground" : "text-muted-foreground",
                      )}
                    >
                      {link.name}
                    </span>
                    {link.limit && (
                      <span className="text-[10px] font-medium uppercase tracking-wide text-brand">
                        ограничение
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>

            <ul className="mt-10 grid gap-6 border-t border-border pt-8 md:grid-cols-3">
              {hero.points.map((point) => (
                <li key={point} className="flex flex-col items-center gap-3 text-mist">
                  <Check className="size-4 text-growth" strokeWidth={1.5} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-xs text-muted-foreground">Результат: готовые выводы и план действий.</p>
          </div>

          <div className="mx-auto mt-14 max-w-3xl text-center">
            <p className="text-heading text-foreground">{hero.method}</p>
            <div className="mt-5 space-y-4 text-base text-muted-foreground">
              <p>{hero.methodNote}</p>
              <p>{hero.benefit}</p>
            </div>
          </div>
        </Container>
      </section>

      <section id="situations" className="scroll-mt-8 py-24">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-display-sm">{situations.title}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{situations.subtitle}</p>
          </div>
          <div className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2">
            {situations.cards.map((card, index) => (
              <article key={card.title} className="rounded-card border border-border bg-background p-6 text-center sm:p-8">
                <span className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  Ситуация {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-heading mt-6 font-medium">{card.title}</h3>
                <p className="mt-3 text-muted-foreground">{card.text}</p>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-4 max-w-5xl rounded-card bg-card p-6 text-center shadow-halo sm:p-10">
            <p className="text-heading mx-auto max-w-3xl text-mist">
              {situations.outroBefore}
              <span className="text-brand">{situations.outroAccent}</span>
            </p>
          </div>
        </Container>
      </section>

      <section id="cause" className="scroll-mt-8 py-24">
        <Container>
          <h2 className="text-display-sm mx-auto max-w-3xl text-center">
            {cause.titleBefore}
            <span className="text-brand-gradient">{cause.titleAccent}</span>
            {cause.titleAfter}
          </h2>

          <div className="mx-auto mt-12 max-w-3xl rounded-card bg-card p-6 shadow-halo sm:p-10">
            <p className="text-center text-xs text-muted-foreground">От спроса до продаж</p>
            <ol className="mt-6 space-y-2">
              {cause.chain.map((step, index) => {
                const example = cause.examples.find((item) => item.at === step);
                const Icon = causeIcons[index] ?? FallbackIcon;
                return (
                  <li key={step} className="flex flex-col items-center">
                    <div
                      className={cn(
                        "flex h-12 items-center justify-center gap-2.5 rounded-full border bg-background px-5",
                        funnelWidths[index] ?? "w-full",
                        example ? "border-ember" : "border-border",
                      )}
                    >
                      <Icon
                        className={cn("size-[18px] shrink-0", example ? "text-ember" : "text-ice")}
                        strokeWidth={1.5}
                      />
                      <span className="min-w-0 truncate text-[15px] font-medium">{step}</span>
                    </div>
                    {example && (
                      <p className="mt-2 max-w-md pb-2 text-center text-[13px] text-mist">{example.text}</p>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="mx-auto mt-4 grid max-w-3xl gap-4 md:grid-cols-2">
            <div className="rounded-card border border-border bg-background p-6 text-center sm:p-8">
              <p className="text-base text-muted-foreground">{cause.intro}</p>
              <p className="mt-4 text-base text-foreground">{cause.relief}</p>
            </div>
            <div className="rounded-card bg-surface p-6 text-center sm:p-8">
              <p className="text-heading text-foreground">{cause.thesis}</p>
              <p className="mt-4 text-base text-muted-foreground">{cause.factors}</p>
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
