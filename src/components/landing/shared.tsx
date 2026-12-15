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

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto w-full max-w-[1200px] px-5 sm:px-8", className)}>{children}</div>
  );
}
