import { Activity, ArrowRight, Compass, RefreshCcw, Wallet } from "lucide-react";

import { cn } from "@/lib/utils";
import { businessChain, cause, hero, situations } from "./content";
import { Container, CtaButton, Eyebrow, SiteNav } from "./shared";

const situationIcons = [Compass, Wallet, RefreshCcw, Activity];

/** Variant A, "Терминал": split hero with a terminal-style screening panel, warm Ember accent. */
export function VariantA() {
  const limitIndex = businessChain.findIndex((link) => link.limit);

  return (
    <div id="top">
      <SiteNav />

      <section className="pb-24 pt-10 lg:pt-16">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            <div className="min-w-0">
              <Eyebrow>{hero.eyebrow}</Eyebrow>
              <h1 className="text-display mt-6">
                <span className="block text-muted-foreground">{hero.question}</span>
                <span className="mt-2 block">
                  {hero.answerBefore}
                  <span className="text-brand-gradient whitespace-nowrap">{hero.answerAccent}</span>
                  {hero.answerAfter}
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base text-mist">{hero.lead}</p>
              <div className="mt-8 flex flex-col gap-4">
                <CtaButton className="w-full sm:w-fit" />
                <p className="max-w-sm text-[13px] text-muted-foreground">{hero.ctaNote}</p>
              </div>
            </div>

            <div className="min-w-0 rounded-card bg-card shadow-halo">
              <div className="flex items-center justify-between gap-3 px-5 py-4">
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Пример скрининга</p>
                  <p className="truncate text-lg font-medium tracking-tight">Цепочка бизнеса</p>
                </div>
                <span className="shrink-0 rounded-full border border-growth/60 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-growth">
                  7 звеньев
                </span>
              </div>
              <ol>
                {businessChain.map((link, index) => {
                  const afterLimit = limitIndex >= 0 && index > limitIndex;
                  return (
                    <li
                      key={link.name}
                      className={cn(
                        "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-t border-border px-5 py-3.5",
                        link.limit && "bg-surface",
                      )}
                    >
                      <span className="w-5 text-xs tabular-nums text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={cn(
                            "truncate text-[15px] font-medium",
                            afterLimit && "text-muted-foreground",
                          )}
                        >
                          {link.name}
                        </p>
                        <div className="mt-2 h-0.5 rounded-full bg-foreground/10">
                          <div
                            className={cn(
                              "h-full rounded-full",
                              link.limit
                                ? "w-1/4 bg-brand-gradient"
                                : afterLimit
                                  ? "w-1/4 bg-smoke"
                                  : "w-full bg-foreground/60",
                            )}
                          />
                        </div>
                      </div>
                      {link.limit ? (
                        <span className="rounded-full border border-brand px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-brand">
                          Ограничение
                        </span>
                      ) : (
                        <span className="rounded-full border border-border px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                          {afterLimit ? "Недополучает" : "Проверено"}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
              <div className="flex items-center gap-3 border-t border-border px-5 py-4 text-[13px]">
                <span className="text-muted-foreground">Точка приложения усилий</span>
                <ArrowRight className="size-4 shrink-0 text-mist" strokeWidth={1.5} />
                <span className="truncate font-medium">
                  {businessChain[limitIndex]?.name ?? businessChain[0].name}
                </span>
              </div>
            </div>
          </div>

          <dl className="mt-16 grid gap-px overflow-hidden rounded-card bg-border sm:grid-cols-3">
            {hero.facts.map((fact) => (
              <div key={fact.label} className="bg-background p-6">
                <dt className="text-xs text-muted-foreground">{fact.label}</dt>
                <dd className="mt-2 text-[2.5rem] font-bold leading-none tracking-[-0.06em]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <div className="min-w-0">
              <p className="text-heading text-foreground">{hero.method}</p>
              <p className="mt-4 text-base text-muted-foreground">{hero.methodNote}</p>
              <p className="mt-4 text-base text-muted-foreground">{hero.benefit}</p>
            </div>
            <ol className="min-w-0">
              {hero.points.map((point, index) => (
                <li
                  key={point}
                  className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 border-t border-border py-5 last:border-b"
                >
                  <span className="text-xs tabular-nums text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-base text-mist">{point}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section id="situations" className="scroll-mt-8 border-t border-border py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div className="min-w-0 lg:sticky lg:top-16 lg:self-start">
              <Eyebrow>Ситуации</Eyebrow>
              <h2 className="text-display-sm mt-6">{situations.title}</h2>
              <p className="mt-4 text-lg text-muted-foreground">{situations.subtitle}</p>
            </div>
            <div className="grid min-w-0 gap-4 sm:grid-cols-2">
              {situations.cards.map((card, index) => {
                const Icon = situationIcons[index] ?? Compass;
                return (
                  <article key={card.title} className="rounded-card bg-card p-6 shadow-halo-soft">
                    <div className="flex items-center justify-between">
                      <span className="flex size-9 items-center justify-center rounded-md border border-border">
                        <Icon className="size-[18px] text-mist" strokeWidth={1.5} />
                      </span>
                      <span className="text-xs tabular-nums text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium leading-snug tracking-tight">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-muted-foreground">{card.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
          <p className="text-heading-lg mt-16 max-w-3xl text-mist">
            {situations.outroBefore}
            <span className="text-brand">{situations.outroAccent}</span>
          </p>
        </Container>
      </section>

      <section id="cause" className="scroll-mt-8 border-t border-border py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <h2 className="text-display-sm min-w-0">
              {cause.titleBefore}
              <span className="text-brand-gradient">{cause.titleAccent}</span>
              {cause.titleAfter}
            </h2>
            <div className="min-w-0 space-y-4 text-base text-muted-foreground">
              <p>{cause.intro}</p>
              <p className="text-foreground">{cause.relief}</p>
              <p>
                <span className="text-foreground">{cause.thesis}</span> {cause.factors}
              </p>
            </div>
          </div>

          <div className="mt-14 rounded-card bg-card p-6 shadow-halo sm:p-8">
            <p className="text-xs text-muted-foreground">Вся цепочка — от спроса до продаж</p>
            <ol className="mt-6 flex flex-col gap-3 md:flex-row md:items-center">
              {cause.chain.map((step, index) => {
                const flagged = cause.examples.some((example) => example.at === step);
                return (
                  <li key={step} className="flex min-w-0 flex-col gap-3 md:flex-1 md:flex-row md:items-center">
                    <span
                      className={cn(
                        "flex h-12 min-w-0 flex-1 items-center justify-center rounded-full border px-4 text-[15px] font-medium",
                        flagged ? "border-brand text-foreground" : "border-border text-mist",
                      )}
                    >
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
                <div key={example.at} className="rounded-[10px] bg-surface p-5">
                  <span className="rounded-full border border-brand px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-brand">
                    {example.at}
                  </span>
                  <p className="mt-4 text-base text-mist">{example.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-16">
            <p className="text-heading min-w-0 text-foreground">{cause.warning}</p>
            <div className="min-w-0">
              <p className="text-base text-muted-foreground">{cause.conclusion}</p>
              <CtaButton className="mt-8 w-full sm:w-fit" />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
