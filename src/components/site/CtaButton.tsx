import { Link } from "@tanstack/react-router";
import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const ctaVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-sm text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-soft hover:bg-primary-deep hover:shadow-lift",
        gold: "bg-accent text-accent-foreground shadow-soft hover:brightness-95 hover:shadow-lift",
        outline:
          "border border-primary/25 bg-transparent text-primary hover:border-primary hover:bg-primary hover:text-primary-foreground",
        ghostLight:
          "border border-primary-foreground/30 text-primary-foreground hover:border-accent hover:text-accent",
        link: "text-primary underline-offset-8 hover:text-accent hover:underline px-0",
      },
      size: {
        md: "px-6 py-3",
        lg: "px-8 py-4 text-[0.95rem]",
        sm: "px-4 py-2 text-xs",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type CtaProps = VariantProps<typeof ctaVariants> & {
  to?: string;
  href?: string;
  className?: string;
  children: ReactNode;
};

export function CtaButton({ to, href, variant, size, className, children }: CtaProps) {
  const classes = cn(ctaVariants({ variant, size }), className);

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href ?? "/contact#sourcing-request"} className={classes}>
      {children}
    </a>
  );
}
