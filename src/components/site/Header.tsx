// Served straight from /public as stable URLs (no build hashing), so the logo
// cannot break when the deployment changes asset file names.
const logoDark = "/ess-logo-dark.png";
const logoLight = "/ess-logo-light.png";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { CtaButton } from "./CtaButton";
import { cn } from "@/lib/utils";


export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Why Pakistan", href: "/why-pakistan" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Quality & Compliance", href: "/#quality" },
  { label: "Insights", href: "/#insights" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-border bg-background/95 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="container-ess flex h-20 items-center justify-between gap-2 sm:gap-6">
        <a href="/" className="flex min-w-0 items-center gap-2 leading-none sm:gap-3">
          <img
            src={scrolled || open ? logoDark : logoLight}
            alt="Easy Sourcing Solution logo"
            className="h-9 w-auto shrink-0 object-contain sm:h-12"
            width={232}
            height={136}
            decoding="async"
          />
          <span className="flex min-w-0 flex-col">
            <span
              className={cn(
                "font-display text-[1rem] font-semibold tracking-tight transition-colors sm:text-xl",
                scrolled || open ? "text-primary" : "text-primary-foreground",
              )}
            >
              Easy Sourcing Solution
            </span>
            <span
              className={cn(
                "mt-1 text-[0.46rem] font-medium uppercase tracking-[0.08em] transition-colors sm:text-[0.6rem] sm:tracking-[0.22em]",
                scrolled || open ? "text-muted-foreground" : "text-primary-foreground/70",
              )}
            >
              Your Trusted Sourcing Partner
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Main">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={cn(
                "text-[0.8rem] font-medium transition-colors",
                scrolled
                  ? "text-foreground/75 hover:text-primary"
                  : "text-primary-foreground/80 hover:text-accent",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center lg:flex">
          <CtaButton
            href="/contact#sourcing-request"
            variant={scrolled ? "primary" : "gold"}
            size="sm"
            className="whitespace-nowrap"
          >
            Request a Sourcing Quote
          </CtaButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className={cn(
            "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border transition-colors xl:hidden",
            scrolled || open
              ? "border-border text-primary"
              : "border-primary-foreground/30 text-primary-foreground",
          )}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-border bg-background xl:hidden">
          <nav className="container-ess flex flex-col py-4" aria-label="Mobile">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-border/60 py-3 text-sm font-medium text-foreground/80 last:border-b-0 hover:text-primary"
              >
                {item.label}
              </a>
            ))}
            <CtaButton href="/contact#sourcing-request" className="mt-5 w-full">
              Request a Sourcing Quote
            </CtaButton>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
