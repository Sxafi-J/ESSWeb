import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  copy?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
  tone = "dark",
  className,
}: Props) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2
        className={cn(
          "mt-4 text-balance text-3xl leading-[1.12] sm:text-4xl lg:text-[2.85rem]",
          tone === "light" ? "text-primary-foreground" : "text-primary",
        )}
      >
        {title}
      </h2>
      <span className={cn("rule-gold mt-6", align === "center" && "mx-auto")} />
      {copy ? (
        <p
          className={cn(
            "mt-6 text-base leading-relaxed",
            tone === "light" ? "text-primary-foreground/75" : "text-muted-foreground",
          )}
        >
          {copy}
        </p>
      ) : null}
    </div>
  );
}
