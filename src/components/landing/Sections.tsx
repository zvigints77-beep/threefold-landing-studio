import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  Clock,
  Handshake,
  ListChecks,
  Lock,
  Megaphone,
  MessagesSquare,
  MoveHorizontal,
  MoveVertical,
  Package,
  ShieldCheck,
  Globe,
  Users,
  Waypoints,
  X,
} from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import {
  checks,
  deliverables,
  faq,
  final,
  fit,
  guarantees,
  lever,
  method,
  price,
  process,
  symptoms,
} from "./content";
import { Container, CtaButton, FallbackIcon } from "./shared";

/** Icons for `checks.cards` and `guarantees.items`, by index. */
const checkIcons = [Globe, Package, Users, Megaphone, Handshake, BarChart3];
const guaranteeIcons = [ListChecks, MessagesSquare, Waypoints, ArrowRight, Lock, Clock];

/** Two-headed arrow that sits in the gap between two linked cards. */
function LinkArrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute z-10 flex size-8 items-center justify-center text-brand",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** `light` turns the block into a white band (`band-light` in styles.css); bands alternate with the black canvas. */
function Section({
  children,
  light = false,
  className,
}: {
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <section className={cn("border-t border-border py-24", light && "band-light", className)}>
      <Container>{children}</Container>
    </section>
  );
}

function SectionHead({ title, subtitle }: { title: ReactNode; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <h2 className="text-display-sm">{title}</h2>
      {subtitle && <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

function CtaBlock({ label, note }: { label: string; note: string }) {
  return (
    <div className="mt-12 flex flex-col items-center text-center">
      <CtaButton label={label} className="w-full sm:w-fit" />
      <p className="mt-4 max-w-sm text-[13px] text-muted-foreground">{note}</p>
    </div>
  );
}

function CheckList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-base text-mist">
          <Check className="mt-1 size-4 shrink-0 text-brand" strokeWidth={1.5} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Abstract preview of the "business map" document: linked nodes, two of them flagged. */
function MapPreview() {
  const nodes = [false, false, true, false, true, false];
  return (
    <div aria-hidden className="grid grid-cols-3 gap-3 rounded-[10px] bg-surface p-5">
      {nodes.map((flagged, index) => (
        <div
          key={index}
          className={cn(
            "flex h-14 flex-col justify-center gap-1.5 rounded-[10px] border bg-background px-3",
            flagged ? "border-ember" : "border-border",
          )}
        >
          <span className={cn("h-1.5 w-8 rounded-full", flagged ? "bg-ember" : "bg-ice")} />
          <span className="h-1 w-full rounded-full bg-foreground/10" />
        </div>
      ))}
    </div>
  );
}

/** Abstract preview of the "constraints map" document: a ranked list with the main constraint on top. */
function PriorityPreview() {
  const rows = ["w-full", "w-3/4", "w-1/2"];
  return (
    <div aria-hidden className="space-y-3 rounded-[10px] bg-surface p-5">
      {rows.map((width, index) => (
        <div key={width} className="flex h-[38px] items-center gap-3 rounded-full border border-border bg-background px-4">
          <span className={cn("text-xs tabular-nums", index === 0 ? "text-brand" : "text-muted-foreground")}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="min-w-0 flex-1">
            <span className={cn("block h-1.5 rounded-full", width, index === 0 ? "bg-brand" : "bg-foreground/15")} />
          </span>
        </div>
      ))}
    </div>
  );
}

/** Landing blocks 4–14, rendered after the first three screens. */
export function LandingSections() {
  return (
    <>
      <Section>
        <SectionHead
          title={
            <>
              {symptoms.titleBefore}
              <span className="text-brand-gradient">{symptoms.titleAccent}</span>
            </>
          }
          subtitle={symptoms.subtitle}
        />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {symptoms.cards.map((card) => (
            <article
              key={card.symptom}
              className="flex flex-col items-center rounded-card bg-card p-6 text-center shadow-halo-soft"
            >
              <h3 className="text-heading font-medium text-balance">{card.symptom}</h3>
              <ArrowDown className="mt-5 size-4 text-brand" strokeWidth={1.5} />
              <p className="mt-5 text-xs text-muted-foreground">{symptoms.causesLabel}</p>
              <p className="mt-2 text-base text-mist">{card.text}</p>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-14 max-w-3xl text-center">
          <p className="text-base text-muted-foreground">{symptoms.note}</p>
          <p className="text-heading-lg mt-6 text-foreground">{symptoms.conclusion}</p>
        </div>
      </Section>

      <Section light>
        <SectionHead
          title={
            <>
              <span className="block text-muted-foreground">{lever.question}</span>
              <span className="mt-2 block">
                {lever.titleBefore}
                <span className="text-brand-gradient">{lever.titleAccent}</span>
              </span>
            </>
          }
        />
        <div className="mx-auto mt-8 max-w-2xl space-y-4 text-center text-base text-muted-foreground">
          {lever.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-14 grid items-center gap-4 rounded-card bg-card p-6 shadow-halo sm:p-8 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
          <div className="flex flex-col items-center gap-4">
            <ul className="flex flex-wrap justify-center gap-2">
              {lever.contrast.tasks.map((task) => (
                <li key={task} className="rounded-full border border-border px-3 py-1.5 text-[13px] text-muted-foreground">
                  {task}
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground">{lever.contrast.tasksLabel}</p>
          </div>
          <ArrowRight className="mx-auto size-4 rotate-90 text-smoke md:rotate-0" strokeWidth={1.5} />
          <p className="mx-auto flex min-h-12 w-fit items-center rounded-full border border-brand px-5 py-2 text-center text-[15px] font-medium text-brand shadow-brand">
            {lever.contrast.limit}
          </p>
          <ArrowRight className="mx-auto size-4 rotate-90 text-smoke md:rotate-0" strokeWidth={1.5} />
          <div className="mx-auto flex w-full max-w-[240px] flex-col items-center gap-4">
            <div className="w-full">
              <PriorityPreview />
            </div>
            <p className="text-xs text-muted-foreground">{lever.contrast.plan}</p>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-4xl">
          <p className="text-heading text-center text-foreground">{lever.listTitle}</p>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2">
            {lever.list.map((item, index) => (
              <li key={item} className="rounded-card border border-border bg-background p-6 text-center">
                <span className="text-xs tabular-nums text-brand">{String(index + 1).padStart(2, "0")}</span>
                <p className="mt-3 text-base text-mist">{item}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="mx-auto mt-14 max-w-3xl text-center">
          <p className="text-base text-muted-foreground">{lever.outro}</p>
          <p className="text-heading-lg mt-6 text-foreground">{lever.conclusion}</p>
        </div>
      </Section>

      <Section>
        <SectionHead
          title={
            <>
              {method.titleBefore}
              <span className="text-brand-gradient">{method.titleAccent}</span>
              {method.titleAfter}
            </>
          }
        />
        <div className="mx-auto mt-8 max-w-2xl space-y-4 text-center text-base text-muted-foreground">
          <p>
            <span className="font-medium text-foreground">{method.definitionName}</span>
            {method.definition}
          </p>
          <p>{method.text}</p>
        </div>

        <ol className="mt-12 flex flex-col gap-3 md:flex-row md:items-center">
          {method.flow.map((step, index) => (
            <li key={step.name} className="flex min-w-0 flex-col gap-3 md:flex-1 md:flex-row md:items-center">
              <span
                className={cn(
                  "flex min-h-12 min-w-0 flex-1 items-center justify-center rounded-full border bg-card px-4 py-2 text-center text-[15px] font-medium leading-tight",
                  step.accent ? "border-brand text-brand shadow-brand" : "border-border text-mist",
                )}
              >
                {step.name}
              </span>
              {index < method.flow.length - 1 && (
                <ArrowRight className="size-4 shrink-0 rotate-90 self-center text-smoke md:rotate-0" strokeWidth={1.5} />
              )}
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-8 max-w-2xl text-center text-base text-muted-foreground">{method.note}</p>

        <div className="mx-auto mt-12 max-w-3xl rounded-card bg-card p-6 text-center shadow-halo sm:p-10">
          <p className="text-heading text-foreground">
            {method.theoryBefore}
            <span className="text-brand">{method.theoryAccent}</span>
            {method.theoryAfter}
          </p>
          <p className="mt-4 text-base text-muted-foreground">{method.theoryNote}</p>
        </div>

        <div className="mt-20">
          <h3 className="text-heading-lg text-center font-medium">{method.compareTitle}</h3>
          <ul className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
            {method.advantages.map((advantage) => (
              <li
                key={advantage}
                className="rounded-full border border-brand bg-brand/10 px-7 py-3 text-xl font-medium tracking-tight text-brand shadow-brand sm:px-9 sm:py-3.5 sm:text-2xl"
              >
                {advantage}
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-card border border-border bg-background">
            <div className="hidden grid-cols-2 border-b border-border md:grid">
              <p className="p-5 text-center text-[15px] font-medium text-muted-foreground">{method.compareHead.usual}</p>
              <p className="border-l border-border bg-card p-5 text-center text-[15px] font-medium text-brand">
                {method.compareHead.screening}
              </p>
            </div>
            {method.compare.map((row) => (
              <div key={row.screening} className="grid border-b border-border last:border-b-0 md:grid-cols-2">
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 p-5 text-muted-foreground">
                  <X className="mt-1 size-4 shrink-0 text-smoke" strokeWidth={1.5} />
                  <p className="text-base">
                    <span className="mb-1 block text-xs md:hidden">{method.compareHead.usual}</span>
                    {row.usual}
                  </p>
                </div>
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 bg-card p-5 md:border-l md:border-border">
                  <Check className="mt-1 size-4 shrink-0 text-brand" strokeWidth={1.5} />
                  <p className="text-base text-foreground">
                    <span className="mb-1 block text-xs text-brand md:hidden">{method.compareHead.screening}</span>
                    {row.screening}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead title={checks.title} subtitle={checks.subtitle} />
        <ol className="relative mx-auto mt-14 grid max-w-5xl gap-12 md:grid-cols-2">
          {checks.cards.map((card, index) => {
            const Icon = checkIcons[index] ?? FallbackIcon;
            return (
              <li
                key={card.title}
                className="relative flex flex-col items-center rounded-card bg-card p-6 text-center shadow-halo-soft"
              >
                {index % 2 === 0 && index < checks.cards.length - 1 && (
                  <LinkArrow className="-right-6 top-1/2 hidden translate-x-1/2 -translate-y-1/2 md:flex">
                    <MoveHorizontal className="size-7" strokeWidth={1.5} />
                  </LinkArrow>
                )}
                {index < checks.cards.length - 1 && (
                  <LinkArrow
                    className={cn(
                      "-bottom-6 left-1/2 -translate-x-1/2 translate-y-1/2",
                      // Two columns: each card links to the one below it, so the last row has no arrow.
                      index >= checks.cards.length - 2 && "md:hidden",
                    )}
                  >
                    <MoveVertical className="size-7" strokeWidth={1.5} />
                  </LinkArrow>
                )}
                <span className="flex size-10 items-center justify-center rounded-md bg-brand">
                  <Icon className="size-[18px] text-background" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 text-lg font-medium leading-snug tracking-tight">
                  <span className="mr-2 tabular-nums text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                  {card.title}
                </h3>
                <p className="mt-3 text-muted-foreground">{card.text}</p>
                <p className="mt-auto pt-5 text-mist">
                  <span className="text-foreground">{checks.whyLabel}</span> {card.why}
                </p>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section light className="py-16">
        <p className="text-heading-lg mx-auto max-w-3xl text-center text-foreground">{checks.outro}</p>
      </Section>

      <Section>
        <SectionHead title={deliverables.title} subtitle={deliverables.subtitle} />
        <p className="mt-8 text-center text-base text-mist">{deliverables.lead}</p>
        <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-2">
          {deliverables.docs.map((doc, index) => (
            <article key={doc.title} className="rounded-card bg-card p-6 shadow-halo sm:p-8">
              {index === 0 ? <MapPreview /> : <PriorityPreview />}
              <h3 className="text-heading mt-8 font-medium">
                <span className="mr-2 tabular-nums text-brand">{index + 1}.</span>
                {doc.title}
              </h3>
              <p className="mt-3 text-base text-muted-foreground">{doc.lead}</p>
              <CheckList items={doc.items} className="mt-5" />
            </article>
          ))}
        </div>
        <div className="mx-auto mt-14 max-w-3xl text-center">
          <p className="text-base text-muted-foreground">{deliverables.note}</p>
          <p className="text-heading-lg mt-6 text-mist">
            {deliverables.outroBefore}
            <span className="text-foreground">{deliverables.outroAccent}</span>
          </p>
        </div>
      </Section>

      <Section light>
        <SectionHead
          title={
            <>
              {price.titleBefore}
              <span className="text-brand-gradient whitespace-nowrap">{price.titleAccent}</span>
              {price.titleAfter}
            </>
          }
        />
        <p className="mx-auto mt-8 max-w-2xl text-center text-base text-muted-foreground">{price.intro}</p>

        <div className="mx-auto mt-12 grid max-w-5xl items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-12">
          <div className="rounded-card border border-border bg-background p-6 text-center sm:p-8">
            <ul className="space-y-3 text-[clamp(2.5rem,5vw,4rem)] font-bold leading-none tracking-[-0.06em] text-foreground">
              {price.attempts.amounts.map((amount) => (
                <li key={amount}>{amount}</li>
              ))}
            </ul>
            <p className="mt-6 text-base text-muted-foreground">{price.attempts.label}</p>
          </div>
          <div className="space-y-5 text-center text-base text-muted-foreground md:text-left">
            {price.problem.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="text-lg font-medium text-foreground">{price.question}</p>
          </div>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl items-center gap-8 rounded-card border border-brand/50 bg-brand/5 p-6 sm:p-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-12">
          <div className="text-center">
            <p className="text-[clamp(3.5rem,6vw,5rem)] font-bold leading-none tracking-[-0.07em] text-brand">{price.screening.amount}</p>
            <p className="mt-4 text-base text-muted-foreground">{price.screening.label}</p>
          </div>
          <p className="text-heading text-center text-foreground md:text-left">{price.thesis}</p>
          <div className="space-y-4 border-t border-brand/20 pt-6 text-center text-base text-muted-foreground md:col-span-2">
            {price.details.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
          <div className="rounded-card bg-card p-6 shadow-halo-soft sm:p-8">
            <h3 className="text-heading font-medium">{price.includedTitle}</h3>
            <CheckList items={price.included} className="mt-6" />
          </div>
          <div className="rounded-card border border-border bg-background p-6 sm:p-8">
            <h3 className="text-heading font-medium">{price.afterTitle}</h3>
            <CheckList items={price.after} className="mt-6" />
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-5xl">
          <h3 className="text-heading-lg text-center font-medium">{price.mainTitle}</h3>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {price.main.map((item) => (
              <li key={item} className="rounded-card border border-brand/50 bg-background p-6 text-center text-base text-foreground">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <CtaBlock label={price.cta} note={price.ctaNote} />
      </Section>

      <Section>
        <SectionHead
          title={
            <>
              <span className="text-brand-gradient">{guarantees.titleAccent}</span>
              {guarantees.titleAfter}
            </>
          }
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {guarantees.items.map((item, index) => {
            const Icon = guaranteeIcons[index] ?? FallbackIcon;
            return (
              <li key={item.title} className="flex flex-col items-center rounded-card bg-card p-6 text-center shadow-halo-soft">
                <span className="flex size-10 items-center justify-center rounded-md border border-border">
                  <Icon className="size-[18px] text-brand" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 text-lg font-medium leading-snug tracking-tight">{item.title}</h3>
                <p className="mt-3 text-muted-foreground">{item.text}</p>
              </li>
            );
          })}
        </ul>
        <div className="mx-auto mt-4 flex max-w-3xl flex-col items-center rounded-card border border-brand bg-card p-6 text-center shadow-brand sm:p-10">
          <ShieldCheck className="size-7 text-brand" strokeWidth={1.5} />
          <h3 className="text-heading-lg mt-5 font-medium">{guarantees.service.title}</h3>
          <p className="mt-3 max-w-xl text-base text-mist">{guarantees.service.text}</p>
        </div>
      </Section>

      <Section className="bg-background">
        <SectionHead title={process.title} subtitle={process.subtitle} />
        <ol className="mx-auto mt-14 max-w-2xl">
          {process.steps.map((step, index) => {
            const last = index === process.steps.length - 1;
            return (
              <li key={step.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-5">
                <div className="flex flex-col items-center">
                  <span
                    className={cn(
                      "flex size-10 shrink-0 items-center justify-center rounded-full border bg-card text-[13px] font-medium tabular-nums",
                      last ? "border-brand text-brand shadow-brand" : "border-border text-mist",
                    )}
                  >
                    {index + 1}
                  </span>
                  {!last && <span aria-hidden className="dotted-leader-y my-1.5 w-1.5 flex-1" />}
                </div>
                <div className={cn("min-w-0 pt-1.5", !last && "pb-8")}>
                  <h3 className="text-lg font-medium leading-snug tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-base text-muted-foreground">{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section>
        <SectionHead title={fit.title} subtitle={fit.subtitle} />
        <div className="mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-2">
          <div className="rounded-card border border-brand/50 bg-card p-6 shadow-halo-soft sm:p-8">
            <h3 className="text-heading font-medium text-brand">{fit.yes.title}</h3>
            <p className="mt-2 text-base text-muted-foreground">{fit.yes.lead}</p>
            <CheckList items={fit.yes.items} className="mt-5" />
          </div>
          <div className="rounded-card border border-border bg-background p-6 sm:p-8">
            <h3 className="text-heading font-medium text-muted-foreground">{fit.no.title}</h3>
            <p className="mt-2 text-base text-muted-foreground">{fit.no.lead}</p>
            <ul className="mt-5 space-y-3">
              {fit.no.items.map((item) => (
                <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-base text-muted-foreground">
                  <X className="mt-1 size-4 shrink-0 text-smoke" strokeWidth={1.5} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <CtaBlock label={fit.cta} note={fit.ctaNote} />
      </Section>

      <Section>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2 className="text-display">
            {final.titleBefore}
            <span className="text-brand-gradient">{final.titleAccent}</span>
          </h2>
          <p className="mt-5 text-lg text-mist">{final.lead}</p>
          <p className="text-heading-lg mt-12 text-foreground">{final.subtitle}</p>
          <div className="mt-6 max-w-2xl space-y-4 text-base text-muted-foreground">
            {final.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <CtaBlock label={final.cta} note={final.ctaNote} />
        <div className="mx-auto mt-16 max-w-3xl rounded-card bg-card p-6 text-center shadow-halo sm:p-10">
          <p className="text-heading-lg text-foreground text-balance">{final.next.title}</p>
          <p className="mt-4 text-base text-brand">{final.next.lead}</p>
          <p className="mt-4 text-base text-muted-foreground">{final.next.text}</p>
        </div>
      </Section>

      <Section className="bg-background">
        <SectionHead title={faq.title} />
        <div className="mx-auto mt-12 max-w-3xl space-y-3">
          {faq.items.map((item) => (
            <details key={item.question} className="group rounded-card bg-card px-6 shadow-halo-soft">
              <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5 text-lg font-medium leading-snug tracking-tight [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDown
                  className="size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-180 group-open:text-brand"
                  strokeWidth={1.5}
                />
              </summary>
              <div className="space-y-3 pb-6 text-base text-muted-foreground">
                {item.answer.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
