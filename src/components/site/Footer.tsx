// Served straight from /public as a stable URL so the logo cannot break.
const logoDark = "/ess-logo-dark.png";
import { Mail, MapPin, Phone } from "lucide-react";



const columns = [
  {
    title: "Company",
    links: ["About", "Why ESS", "Why Pakistan", "How It Works"],
  },
  {
    title: "Services",
    links: [
      "Product Sourcing",
      "Supplier Verification",
      "Custom Manufacturing",
      "Private Label",
      "Quality Assurance",
      "Export Support",
    ],
  },
  {
    title: "Products",
    links: [
      "Footwear",
      "Sports & Fitness",
      "Apparel & Workwear",
      "Home Textiles",
      "Bags",
      "Food Ingredients",
    ],
  },
  {
    title: "Resources",
    links: ["Insights", "Quality & Compliance", "Contact"],
  },
];

const anchors: Record<string, string> = {
  Footwear: "/products/footwear",
  "Sports & Fitness": "/products/sports-fitness",
  "Apparel & Workwear": "/products/apparel-workwear",
  "Home Textiles": "/products/home-textiles",
  Bags: "/products/bags-carry-solutions",
  "Food Ingredients": "/products/food-ingredients-condiments",
  About: "/about",
  "Why ESS": "/#why-ess",
  "Why Pakistan": "/why-pakistan",
  "How It Works": "/how-it-works",
  Insights: "/#insights",
  "Quality & Compliance": "/#quality",
  Contact: "/contact",
};

export function Footer() {
  return (
    <footer className="bg-primary-deep text-primary-foreground">
      <div className="container-ess py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2.7fr]">
          <div>
            <span className="inline-block rounded-sm bg-background px-3 py-2">
              <img
                src={logoDark}
                alt="Easy Sourcing Solution logo"
                className="h-12 w-auto"
                width={232}
                height={136}
                decoding="async"
              />
            </span>
            <p className="mt-4 font-display text-2xl">Easy Sourcing Solution</p>
            <p className="mt-2 text-[0.65rem] font-medium uppercase tracking-[0.28em] text-accent">
              Your Trusted Sourcing Partner from Pakistan to the World
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
              A Pakistan-based B2B sourcing and procurement partner connecting international
              buyers with suitable manufacturing partners.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-accent">
                  {column.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a
                        href={anchors[link] ?? (column.title === "Services" ? "/services" : "/products")}
                        className="text-sm text-primary-foreground/70 transition-colors hover:text-accent"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-6 border-t border-primary-foreground/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-accent">Contact</p>
            <p className="mt-3 text-sm text-primary-foreground/80">Easy Sourcing Solution</p>
            <p className="mt-1 flex items-center gap-2 text-sm text-primary-foreground/60">
              <MapPin className="h-4 w-4 text-accent" /> Karachi, Pakistan
            </p>
          </div>
          <a href="mailto:easysourcingsolution@gmail.com" className="flex items-center gap-3 self-end text-sm text-primary-foreground/75 transition-colors hover:text-accent">
            <Mail className="h-4 w-4 shrink-0 text-accent" /> easysourcingsolution@gmail.com
          </a>
          <a href="tel:+923462816052" className="flex items-center gap-3 self-end text-sm text-primary-foreground/75 transition-colors hover:text-accent">
            <Phone className="h-4 w-4 shrink-0 text-accent" /> +92 346 2816052
          </a>
          <a href="tel:+971503947208" className="flex items-center gap-3 self-end text-sm text-primary-foreground/75 transition-colors hover:text-accent">
            <Phone className="h-4 w-4 shrink-0 text-accent" /> +971 50 394 7208
          </a>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-primary-foreground/15 pt-8 text-xs text-primary-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Easy Sourcing Solution. All rights reserved.</p>
          <p>Sourcing &middot; Manufacturing &middot; Quality &middot; Export</p>
        </div>
      </div>
    </footer>
  );
}
