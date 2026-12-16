import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import { businessChain, chainMotion } from "./content";
import { FallbackIcon, chainIcons } from "./shared";

const STEP_MS = 2500;
const START = Math.max(
  0,
  businessChain.findIndex((link) => link.limit),
);

/**
 * First-screen chain. The "limit" marker and its glow move from link to link on a timer
 * and follow the mouse, to show the bottleneck can sit anywhere in the chain.
 */
export function HeroChain() {
  const [active, setActive] = useState(START);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing || hovered) return;
    const id = setInterval(() => setActive((i) => (i + 1) % businessChain.length), STEP_MS);
    return () => clearInterval(id);
  }, [playing, hovered]);

  const ToggleIcon = playing ? Pause : Play;

  return (
    <div className="mx-auto mt-12 max-w-3xl">
      <ol
        className="relative grid grid-cols-6"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <span
          aria-hidden
          className="absolute inset-x-[8.33%] top-14 h-px bg-linear-to-r from-ice/25 via-brand/60 to-ice/25 sm:top-[60px]"
        />
        {businessChain.map((link, index) => {
          const Icon = chainIcons[index] ?? FallbackIcon;
          const isLimit = index === active;
          return (
            <li
              key={link.name}
              data-limit={isLimit}
              className="relative flex min-w-0 flex-col items-center gap-3 pt-8"
              onMouseEnter={() => setActive(index)}
            >
              <span
                aria-hidden={!isLimit}
                className={cn(
                  "absolute top-0 whitespace-nowrap rounded-full border border-brand/60 bg-background px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-brand transition-opacity duration-500",
                  // On phones the edge markers hug the screen edge instead of overflowing it.
                  index === 0
                    ? "left-0 sm:left-1/2 sm:-translate-x-1/2"
                    : index === businessChain.length - 1
                      ? "right-0 sm:left-1/2 sm:right-auto sm:-translate-x-1/2"
                      : "left-1/2 -translate-x-1/2",
                  isLimit ? "opacity-100" : "opacity-0",
                )}
              >
                {chainMotion.limitLabel}
              </span>
              <span
                className={cn(
                  "flex size-12 items-center justify-center rounded-2xl border bg-card transition-[border-color,box-shadow] duration-500 sm:size-14",
                  isLimit ? "border-brand shadow-brand" : "border-border",
                )}
              >
                <Icon
                  className={cn("size-5 transition-colors duration-500", isLimit ? "text-brand" : "text-ice")}
                  strokeWidth={1.5}
                />
              </span>
              <span
                className={cn(
                  "text-center text-xs font-medium transition-colors duration-500 sm:text-[13px]",
                  isLimit ? "text-brand" : "text-muted-foreground",
                )}
              >
                {link.name}
              </span>
            </li>
          );
        })}
      </ol>
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        className="mx-auto mt-5 flex items-center gap-1.5 rounded-full px-3 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        <ToggleIcon className="size-3" strokeWidth={1.5} />
        {playing ? chainMotion.pause : chainMotion.play}
      </button>
    </div>
  );
}
