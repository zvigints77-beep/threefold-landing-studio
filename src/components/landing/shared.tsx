import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Globe,
  Handshake,
  Inbox,
  Megaphone,
  Monitor,
  ShoppingBag,
  Tag,
  TrendingUp,
} from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { BRAND, TELEGRAM_URL, hero } from "./content";

export type VariantId = "a" | "b" | "c";

export const VARIANTS: { id: VariantId; label: string; name: string }[] = [
  { id: "a", label: "A", name: "Терминал" },
  { id: "b", label: "B", name: "Схема" },
  { id: "c", label: "C", name: "Тикер" },
];

/** Icons for `businessChain` (first screen) and `cause.chain` (third screen), by index. */
export const chainIcons = [Megaphone, Monitor, Tag, ShoppingBag, TrendingUp];
export const causeIcons = [Globe, Tag, Megaphone, Inbox, Handshake];
export const FallbackIcon = Tag;

/** Pill filled with the variant accent, with a glow of the same colour. */
export function CtaButton({
  className,
  compact = false,
  label = hero.cta,
}: {
  className?: string;
  compact?: boolean;
  /** Button text; each landing block may carry its own call to action. */
  label?: string;
}) {
  return (
    <a
      href={TELEGRAM_URL}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full bg-brand font-semibold text-primary-foreground shadow-brand transition-shadow duration-300 hover:shadow-brand-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal",
        compact ? "h-9 px-4 text-[13px]" : "min-h-12 px-6 py-2.5 text-center text-[15px] leading-tight",
        className,
      )}
    >
      {compact ? "Обсудить задачу" : label}
      <ArrowUpRight
        className="size-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        strokeWidth={2}
      />
    </a>
  );
}

export function SiteNav() {
  return (
    <header className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
      <span className="min-w-0 truncate text-[15px] font-semibold tracking-tight">{BRAND}</span>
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
