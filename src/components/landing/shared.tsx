import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { BRAND, TELEGRAM_URL, hero } from "./content";

export type VariantId = "a" | "b" | "c";

export const VARIANTS: { id: VariantId; label: string; name: string }[] = [
  { id: "a", label: "A", name: "Терминал" },
  { id: "b", label: "B", name: "Схема" },
  { id: "c", label: "C", name: "Тикер" },
];

/** Ghost pill with a soft white halo: the system has no filled CTA colour. */
export function CtaButton({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <a
      href={TELEGRAM_URL}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full border border-foreground/25 bg-background font-medium text-foreground shadow-glow transition-shadow duration-300 hover:shadow-glow-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal",
        compact ? "h-9 px-4 text-[13px]" : "h-12 px-6 text-[15px]",
        className,
      )}
    >
      {compact ? "Обсудить задачу" : hero.cta}
      <ArrowUpRight
        className="size-4 text-mist transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        strokeWidth={1.5}
      />
    </a>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-brand" />
      {children}
    </span>
  );
}

export function SiteNav() {
  return (
    <header className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
      <span className="min-w-0 truncate text-[15px] font-semibold tracking-tight">{BRAND}</span>
      <nav className="hidden items-center gap-1 md:flex" aria-label="Разделы">
        <a
          href="#top"
          className="rounded-full border-b border-signal px-3 py-1.5 text-[13px] font-medium text-foreground"
        >
          Скрининг
        </a>
        <a
          href="#situations"
          className="rounded-full px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Ситуации
        </a>
        <a
          href="#cause"
          className="rounded-full px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Причина
        </a>
      </nav>
      <CtaButton compact className="shrink-0" />
    </header>
  );
}

/** Floating dock that switches between the three design variants. */
export function VariantDock({ current }: { current: VariantId }) {
  return (
    <nav
      aria-label="Варианты дизайна"
      className="fixed inset-x-0 bottom-5 z-50 mx-auto flex w-fit max-w-[calc(100vw-1.5rem)] items-center gap-1 rounded-full border border-mist/40 bg-card p-1.5 shadow-halo"
    >
      <span className="hidden px-3 text-xs text-muted-foreground sm:inline">Вариант</span>
      {VARIANTS.map((variant) => {
        const active = variant.id === current;
        return (
          <Link
            key={variant.id}
            to="/"
            search={{ v: variant.id }}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors",
              active
                ? "bg-background text-foreground shadow-glow"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <span className="tabular-nums">{variant.label}</span>
            <span className={cn(active ? "inline" : "hidden sm:inline")}>{variant.name}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto w-full max-w-[1200px] px-5 sm:px-8", className)}>{children}</div>
  );
}
