import { cn } from "@/lib/utils";
import { businessChain, cause, hero, situations } from "./content";
import { LandingSections } from "./Sections";
import { Container, CtaButton, FallbackIcon, SiteNav, causeIcons, chainIcons } from "./shared";

/** Variant B, "Схема": centred hero over a wide horizontal chain diagram, cool Frost accent. */
export function VariantB() {
  return (
    <div
      id="top"
      style={{ "--brand": "var(--ice)", "--brand-gradient": "var(--gradient-ice)" } as React.CSSProperties}
    >
      <SiteNav />

      <section className="pb-24 pt-12 lg:pt-20">
        <Container>
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <h1 className="text-display">
              <span className="block">{hero.question}</span>
              <span className="mt-2 block text-muted-foreground">
                {hero.answerBefore}
                <span className="text-brand-gradient whitespace-nowrap">{hero.answerAccent}</span>
                {hero.answerAfter}
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base text-mist">{hero.lead}</p>
            <CtaButton className="mt-8 w-full sm:w-fit" />
            <p className="mt-4 max-w-sm text-[13px] text-muted-foreground">{hero.ctaNote}</p>
          </div>

          <div className="relative mt-16 rounded-card bg-card px-5 py-8 shadow-halo sm:px-8 sm:py-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground">Цепочка бизнеса · пример скрининга</p>
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="size-1.5 rounded-full bg-brand" />
                главное ограничение роста
              </p>
            </div>
            <ol className="mt-10 flex flex-col md:flex-row md:items-start">
              {businessChain.map((link, index) => {
                const Icon = chainIcons[index] ?? FallbackIcon;
                return (
                  <li key={link.name} className="flex flex-col items-center md:flex-1 md:flex-row md:items-start">
                    <div className="flex w-full flex-col items-center gap-3 md:w-auto md:flex-1">
                      <span
                        className={cn(
                          "flex size-14 items-center justify-center rounded-full border bg-background",
                          link.limit ? "border-brand shadow-glow" : "border-border",
                        )}
                      >
                        <Icon
                          className={cn("size-5", link.limit ? "text-brand" : "text-mist")}
                          strokeWidth={1.5}
                        />
                      </span>
                      <span
                        className={cn(
                          "text-center text-[13px] font-medium",
                          link.limit ? "text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {link.name}
                      </span>
                      {link.limit && (
                        <span className="whitespace-nowrap rounded-full border border-brand px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-brand">
                          Точка усилий
                        </span>
                      )}
                    </div>
                    {index < businessChain.length - 1 && (
                      <span
                        aria-hidden
                        className="dotted-leader-y my-2 h-8 w-1.5 md:dotted-leader md:my-0 md:mt-[26px] md:h-1.5 md:w-8 md:shrink-0 lg:w-12"
                      />
                    )}
                  </li>
                );
              })}
            </ol>
          </div>

          <dl className="mt-12 grid sm:grid-cols-3">
            {hero.facts.map((fact) => (
              <div
                key={fact.label}
                className="border-t border-border py-6 text-center sm:border-l sm:border-t-0 sm:first:border-l-0"
              >
                <dd className="text-[2.5rem] font-bold leading-none tracking-[-0.06em]">{fact.value}</dd>
                <dt className="mt-3 text-xs text-muted-foreground">{fact.label}</dt>
              </div>
            ))}
          </dl>

          <div className="mx-auto mt-14 max-w-3xl text-center">
            <p className="text-heading-lg text-foreground">{hero.method}</p>
            <p className="mt-5 text-base text-muted-foreground">
              {hero.methodNote} {hero.benefit}
            </p>
          </div>

          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {hero.points.map((point, index) => (
              <li key={point} className="rounded-card border border-border p-6">
                <span className="text-xs tabular-nums text-brand">{String(index + 1).padStart(2, "0")}</span>
                <p className="mt-6 text-base text-mist">{point}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="situations" className="scroll-mt-8 py-24">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-display-sm">{situations.title}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{situations.subtitle}</p>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {situations.cards.map((card, index) => (
              <article
                key={card.title}
                className="flex min-h-[340px] flex-col rounded-card bg-card p-6 shadow-halo-soft"
              >
                <span className="text-[2.5rem] font-bold leading-none tracking-[-0.06em] text-smoke">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="mt-auto pt-10">
                  <h3 className="text-lg font-medium leading-snug tracking-tight">{card.title}</h3>
                  <p className="mt-3 text-muted-foreground">{card.text}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="text-heading-lg mx-auto mt-16 max-w-3xl text-center text-mist">
            {situations.outroBefore}
            <span className="text-foreground">{situations.outroAccent}</span>
          </p>
        </Container>
      </section>

      <section id="cause" className="scroll-mt-8 py-24">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-display-sm">
              {cause.titleBefore}
              <span className="text-brand-gradient">{cause.titleAccent}</span>
              {cause.titleAfter}
            </h2>
          </div>

          <div className="mt-14 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-14">
            <div className="min-w-0 space-y-4 text-center text-base text-muted-foreground lg:text-right">
              <p>{cause.intro}</p>
              <p className="text-foreground">{cause.relief}</p>
              <p className="text-foreground">{cause.thesis}</p>
              <p>{cause.factors}</p>
            </div>

            <ol className="mx-auto flex w-full max-w-[280px] flex-col lg:w-[280px] items-center rounded-card bg-card p-6 shadow-halo">
              {cause.chain.map((step, index) => {
                const flagged = cause.examples.some((example) => example.at === step);
                const Icon = causeIcons[index] ?? FallbackIcon;
                return (
                  <li key={step} className="flex w-full flex-col items-center">
                    <span
                      className={cn(
                        "flex h-12 w-full items-center justify-center gap-2.5 rounded-full border bg-background text-[15px] font-medium",
                        flagged ? "border-brand text-foreground shadow-glow" : "border-border text-mist",
                      )}
                    >
                      <Icon
                        className={cn("size-[18px] shrink-0", flagged ? "text-ember" : "text-ice")}
                        strokeWidth={1.5}
                      />
                      {step}
                    </span>
                    {index < cause.chain.length - 1 && (
                      <span aria-hidden className="dotted-leader-y my-1.5 h-7 w-1.5" />
                    )}
                  </li>
                );
              })}
            </ol>

            <div className="min-w-0 space-y-4">
              {cause.examples.map((example) => (
                <div key={example.at} className="rounded-card border border-border p-5">
                  <p className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="size-1.5 rounded-full bg-brand" />
                    Например · {example.at}
                  </p>
                  <p className="mt-3 text-base text-mist">{example.text}</p>
                </div>
              ))}
              <p className="text-base text-muted-foreground">{cause.warning}</p>
            </div>
          </div>

          <div className="mx-auto mt-16 flex max-w-3xl flex-col items-center text-center">
            <p className="text-heading-lg text-foreground">{cause.conclusion}</p>
            <CtaButton className="mt-8 w-full sm:w-fit" />
          </div>
        </Container>
      </section>

      <LandingSections />
    </div>
  );
}
