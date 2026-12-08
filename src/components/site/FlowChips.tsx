import { ArrowDown, ArrowRight } from "lucide-react";
import { Fragment } from "react";

import { cn } from "@/lib/utils";

type Props = { steps: string[]; tone?: "dark" | "light"; highlight?: string; className?: string };

/** Horizontal flow on desktop, vertical on mobile. */
export function FlowChips({ steps, tone = "dark", highlight, className }: Props) {
  const light = tone === "light";
  return (
    <ol className={cn("flex flex-col items-start gap-2 md:flex-row md:flex-wrap md:items-center md:gap-3", className)}>
      {steps.map((s, i) => (
        <Fragment key={s}>
          <li
            className={cn(
              "rounded-sm border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em]",
              s === highlight
                ? "border-accent bg-accent text-accent-foreground"
                : light
                  ? "border-primary-foreground/25 text-primary-foreground"
                  : "border-border bg-card text-primary",
            )}
          >
            {s}
          </li>
          {i < steps.length - 1 ? (
            <li aria-hidden className="text-accent">
              <ArrowRight className="hidden h-4 w-4 md:block" />
              <ArrowDown className="ml-4 h-4 w-4 md:hidden" />
            </li>
          ) : null}
        </Fragment>
      ))}
    </ol>
  );
}
