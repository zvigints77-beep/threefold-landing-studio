import { Check } from "lucide-react";

import { cn } from "@/lib/utils";
import { businessChain, cause, hero, situations } from "./content";
import { Container, CtaButton, Eyebrow, SiteNav } from "./shared";

const funnelWidths = ["w-full", "w-[86%]", "w-[72%]", "w-[58%]", "w-[44%]"];

/** Variant C, "Тикер": full-width headline, price ticker and a narrowing funnel, Volt accent. */
export function VariantC() {
  const [duration, price] = hero.facts;

  return (
    <div
      id="top"
      style={{ "--brand": "var(--volt)", "--brand-gradient": "var(--gradient-volt)" } as React.CSSProperties}
    >
      <SiteNav />

      <section className="pb-24 pt-10 lg:pt-16">
        <Container>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="text-display mt-6 max-w-5xl">
            {hero.question}{" "}
            <span className="text-muted-foreground">
              {hero.answerBefore}
              <span className="text-brand-gradient whitespace-nowrap">{hero.answerAccent}</span>
              {hero.answerAfter}
            </span>
          </h1>

          <div className="mt-12 grid gap-4 lg:grid-cols-12">
            <div className="flex min-w-0 flex-col justify-between gap-10 rounded-card border border-border p-6 sm:p-8 lg:col-span-5">
              <p className="text-lg text-mist">{hero.lead}</p>
              <div>
                <CtaButton className="w-full sm:w-fit" />
                <p className="mt-4 max-w-sm text-[13px] text-muted-foreground">{hero.ctaNote}</p>
              </div>
            </div>

            <div className="flex min-w-0 flex-col rounded-card bg-card p-6 shadow-halo sm:p-8 lg:col-span-4">
              <p className="text-xs text-muted-foreground">Скрининг бизнеса · {price.label.toLowerCase()}</p>
              <p className="mt-3 text-[3.375rem] font-bold leading-none tracking-[-0.07em]">{price.value}</p>
              <p className="mt-3 flex items-center gap-2 text-[15px] font-medium text-growth">
                <span className="size-1.5 rounded-full bg-growth" />
                за {duration.value}
              </p>
              <ul className="mt-8 space-y-3 border-t border-border pt-6">
                {hero.points.map((point) => (
                  <li key={point} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-mist">
                    <Check className="mt-0.5 size-4 text-growth" strokeWidth={1.5} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-6 text-xs text-muted-foreground">
                Результат: готовые выводы и план действий.
              </p>
            </div>

            <div className="min-w-0 rounded-card bg-surface p-6 lg:col-span-3">
              <p className="text-xs text-muted-foreground">Цепочка бизнеса</p>
              <ol className="mt-5 flex flex-col">
                {businessChain.map((link, index) => (
                  <li key={link.name} className="flex flex-col">
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "size-2.5 shrink-0 rounded-full border",
                          link.limit ? "border-brand bg-brand" : "border-mist/60",
                        )}
                      />
                      <span
                        className={cn(
                          "min-w-0 text-[15px] font-medium",
                          link.limit ? "text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {link.name}
                      </span>
                      {link.limit && (
                        <span className="ml-auto shrink-0 text-[10px] font-medium uppercase tracking-wide text-brand">
                          ограничение
                        </span>
                      )}
                    </div>
                    {index < businessChain.length - 1 && (
                      <span aria-hidden className="ml-[4.5px] h-6 w-px bg-border" />
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-12 grid gap-8 border-t border-border pt-10 lg:grid-cols-12">
            <p className="text-heading min-w-0 text-foreground lg:col-span-7">{hero.method}</p>
            <div className="min-w-0 space-y-4 text-base text-muted-foreground lg:col-span-5">
              <p>{hero.methodNote}</p>
              <p>{hero.benefit}</p>
            </div>
          </div>
        </Container>
      </section>

      <section id="situations" className="scroll-mt-8 py-24">
        <Container>
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="flex min-w-0 flex-col justify-between gap-12 rounded-card bg-card p-6 shadow-halo sm:p-8 lg:col-span-4">
              <div>
                <Eyebrow>Ситуации</Eyebrow>
                <h2 className="text-display-sm mt-6">{situations.title}</h2>
                <p className="mt-4 text-lg text-muted-foreground">{situations.subtitle}</p>
              </div>
              <p className="text-base text-mist">
                {situations.outroBefore}
                <span className="text-brand">{situations.outroAccent}</span>
              </p>
            </div>
            <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:col-span-8">
              {situations.cards.map((card, index) => (
                <article key={card.title} className="rounded-card border border-border p-6">
                  <span className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                    Ситуация {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-heading mt-6 font-medium">{card.title}</h3>
                  <p className="mt-3 text-muted-foreground">{card.text}</p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section id="cause" className="scroll-mt-8 py-24">
        <Container>
          <h2 className="text-display-sm max-w-3xl">
            {cause.titleBefore}
            <span className="text-brand-gradient">{cause.titleAccent}</span>
            {cause.titleAfter}
          </h2>

          <div className="mt-12 grid gap-4 lg:grid-cols-12">
            <div className="min-w-0 rounded-card bg-card p-6 shadow-halo sm:p-8 lg:col-span-7">
              <p className="text-xs text-muted-foreground">От спроса до продаж</p>
              <ol className="mt-6 space-y-2">
                {cause.chain.map((step, index) => {
                  const example = cause.examples.find((item) => item.at === step);
                  return (
                    <li key={step}>
                      <div
                        className={cn(
                          "flex h-12 items-center justify-between gap-3 rounded-full border bg-background px-5",
                          funnelWidths[index] ?? "w-full",
                          example ? "border-brand" : "border-border",
                        )}
                      >
                        <span className="min-w-0 truncate text-[15px] font-medium">{step}</span>
                        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      {example && (
                        <p className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-3 pl-5 text-[13px] text-mist">
                          <span aria-hidden className="mt-2 size-1.5 rounded-full bg-brand" />
                          {example.text}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
              <div className="rounded-card border border-border p-6 sm:p-8">
                <p className="text-base text-muted-foreground">{cause.intro}</p>
                <p className="mt-4 text-base text-foreground">{cause.relief}</p>
              </div>
              <div className="flex-1 rounded-card bg-surface p-6 sm:p-8">
                <p className="text-heading text-foreground">{cause.thesis}</p>
                <p className="mt-4 text-base text-muted-foreground">{cause.factors}</p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-8 border-t border-border pt-10 lg:grid-cols-12">
            <p className="text-heading min-w-0 text-foreground lg:col-span-7">{cause.warning}</p>
            <div className="min-w-0 lg:col-span-5">
              <p className="text-base text-muted-foreground">{cause.conclusion}</p>
              <CtaButton className="mt-8 w-full sm:w-fit" />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
