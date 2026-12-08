import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Boxes,
  Briefcase,
  Building2,
  Check,
  Dumbbell,
  FileText,
  Hotel,
  MessageSquare,
  Package,
  Palette,
  Repeat,
  ShoppingBag,
  Ship,
  Store,
  Tag,
  Truck,
  Users,
  UtensilsCrossed,
  Warehouse,
  Workflow,
} from "lucide-react";
import type { ReactNode } from "react";

import servicesHero from "@/assets/services-hero.jpg";
import introImage from "@/assets/intro-partner.jpg";
import devImage from "@/assets/svc-development.jpg";
import privateLabelImage from "@/assets/private-label.jpg";
import qualityImage from "@/assets/svc-quality.jpg";
import packagingImage from "@/assets/svc-packaging.jpg";
import tradeImage from "@/assets/wp-trade.jpg";
import { CtaButton } from "@/components/site/CtaButton";
import { FlowChips } from "@/components/site/FlowChips";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Sourcing Services from Pakistan | Easy Sourcing Solution" },
      {
        name: "description",
        content:
          "End-to-end B2B sourcing support from Pakistan: product sourcing, manufacturer matching, product development, private label, quality coordination, packaging and export support.",
      },
      { property: "og:title", content: "ESS Services — End-to-End Sourcing Support from Pakistan" },
      {
        property: "og:description",
        content: "Your local sourcing team in Pakistan, coordinating suppliers, production, quality and export through one point of contact.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function List({ items, cols = 2 }: { items: string[]; cols?: 2 | 3 }) {
  return (
    <ul className={cn("mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2", cols === 3 && "lg:grid-cols-3")}>
      {items.map((i) => (
        <li key={i} className="flex items-start gap-3 text-sm text-foreground/85">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          {i}
        </li>
      ))}
    </ul>
  );
}

function ServiceBlock({
  id, n, title, line, image, alt, reverse, muted, children,
}: {
  id?: string; n: string; title: string; line: string; image?: string; alt?: string; reverse?: boolean; muted?: boolean; children: ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-20 lg:py-28", muted && "bg-secondary/60")}>
      <div className={cn("container-ess grid items-center gap-12 lg:gap-20", image && "lg:grid-cols-2")}>
        <Reveal className={cn(image && reverse && "lg:order-2")}>
          <span className="font-display text-5xl text-accent">{n}</span>
          <h2 className="mt-4 text-balance text-3xl leading-[1.12] text-primary sm:text-4xl">{title}</h2>
          <p className="mt-3 font-display text-xl italic text-foreground/70">{line}</p>
          <span className="rule-gold mt-6" />
          <div className="mt-6 text-base leading-relaxed text-muted-foreground">{children}</div>
        </Reveal>
        {image ? (
          <Reveal delay={120} className={cn(reverse && "lg:order-1")}>
            <img src={image} alt={alt} width={1280} height={1024} loading="lazy" className="aspect-[5/4] w-full rounded-sm object-cover shadow-lift" />
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

function Cards({ items }: { items: { icon: typeof Tag; title: string; copy?: string }[] }) {
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2">
      {items.map(({ icon: Icon, title, copy }) => (
        <li key={title} className="rounded-sm border border-border bg-card p-6">
          <Icon className="h-5 w-5 text-accent" />
          <h3 className="mt-4 font-sans text-sm font-semibold text-primary">{title}</h3>
          {copy ? <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy}</p> : null}
        </li>
      ))}
    </ul>
  );
}

const partiesWithout = ["Manufacturers", "Packaging providers", "Quality contacts", "Export agents", "Logistics providers"];

const buyers = [
  { icon: Ship, title: "Importers" },
  { icon: Truck, title: "Distributors" },
  { icon: Warehouse, title: "Wholesalers" },
  { icon: Store, title: "Retail Brands" },
  { icon: Tag, title: "Private-Label Brands" },
  { icon: ShoppingBag, title: "E-Commerce Businesses" },
  { icon: Building2, title: "Corporate Procurement Teams" },
  { icon: Hotel, title: "Hospitality Buyers" },
  { icon: Dumbbell, title: "Sports & Fitness Businesses" },
  { icon: UtensilsCrossed, title: "Food Importers & Distributors" },
];

function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* HERO */}
        <section className="relative isolate flex min-h-[80vh] items-center overflow-hidden">
          <img src={servicesHero} alt="Production line with boxed goods on conveyors and palletised stock in a warehouse" width={1376} height={768} className="absolute inset-0 h-full w-full object-cover" />
          <div className="hero-overlay absolute inset-0" />
          <div className="container-ess relative py-36">
            <div className="max-w-2xl">
              <span className="eyebrow">Our Services</span>
              <h1 className="mt-6 text-balance text-4xl leading-[1.08] text-primary-foreground sm:text-5xl lg:text-6xl">
                End-to-End Sourcing Support from Pakistan
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
                Easy Sourcing Solution helps international buyers navigate sourcing, supplier
                identification, product development, quality requirements, private-label production
                and export coordination through one trusted point of contact.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <CtaButton href="/contact#sourcing-request" variant="gold" size="lg">
                  Request a Sourcing Quote <ArrowRight className="h-4 w-4" />
                </CtaButton>
                <CtaButton to="/how-it-works" variant="ghostLight" size="lg">How It Works</CtaButton>
              </div>
            </div>
          </div>
        </section>

        {/* INTRO */}
        <section className="py-24 lg:py-32">
          <div className="container-ess">
            <Reveal>
              <SectionHeading
                eyebrow="More Than Supplier Search"
                title="A Complete Sourcing Support Structure"
                copy="Finding a manufacturer is only one part of international procurement. Buyers also need clear specifications, appropriate suppliers, commercial coordination, production follow-up, quality oversight, packaging and export support. ESS helps coordinate these different stages so buyers can manage sourcing from Pakistan through one structured relationship."
              />
            </Reveal>
            <Reveal delay={120}>
              <FlowChips className="mt-12" highlight="ESS" steps={["Buyer Requirement", "ESS", "Manufacturer", "Production", "Quality", "Export"]} />
            </Reveal>
          </div>
        </section>

        <ServiceBlock muted n="01" title="Product Sourcing" line="Finding the right manufacturing route for your requirement." image={introImage} alt="Hands reviewing a product specification sheet beside product samples">
          <p>ESS helps international buyers explore suitable sourcing options based on product type, specifications, order quantity, customization requirements and commercial objectives.</p>
          <List items={["Product requirement review", "Manufacturer research", "Sourcing options", "Commercial comparison", "Product availability assessment", "Initial feasibility discussions"]} />
          <div className="mt-10"><CtaButton href="/contact#sourcing-request">Start a Sourcing Request <ArrowRight className="h-4 w-4" /></CtaButton></div>
        </ServiceBlock>

        <ServiceBlock n="02" title="Manufacturer Matching & Supplier Verification" line="Connecting your requirement with appropriate manufacturing capabilities.">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-4">
              <p>Instead of relying on random supplier searches, ESS helps identify manufacturing partners that may be suitable for the buyer’s specific product and sourcing requirements.</p>
              <p>Where appropriate, supplier information and manufacturing capabilities can be reviewed before production discussions move forward.</p>
            </div>
            <List items={["Manufacturer identification", "Capability assessment", "Supplier communication", "Production suitability review", "Export-readiness discussions", "Commercial coordination"]} />
          </div>
        </ServiceBlock>

        <ServiceBlock muted reverse n="03" title="Product Development & Custom Manufacturing" line="Turn specifications and ideas into production requirements." image={devImage} alt="Fabric swatches, colour cards, technical sketches and a sample on a workbench">
          <p>For buyers requiring customized products, ESS can help coordinate product specifications with suitable manufacturing partners. Requirements may include:</p>
          <List items={["Product dimensions", "Materials", "Colors", "Design specifications", "Product features", "Branding", "Packaging", "Quantity requirements"]} />
          <FlowChips className="mt-10" steps={["Idea", "Specification", "Sample", "Approval", "Production"]} />
        </ServiceBlock>

        <ServiceBlock n="04" title="Private Label & Branding" line="Source products designed around your brand." image={privateLabelImage} alt="Branded packaging, labels and textile products arranged for private-label production">
          <p>ESS can support private-label and customized production by coordinating branding requirements with appropriate manufacturers and packaging partners, depending on the product and manufacturing capability.</p>
          <Cards items={[
            { icon: Tag, title: "Product Branding", copy: "Logos, labels and brand identification." },
            { icon: Package, title: "Custom Packaging", copy: "Packaging designed around the buyer’s requirements." },
            { icon: Palette, title: "Product Customization", copy: "Materials, colors, dimensions and product features where manufacturing capability allows." },
            { icon: Boxes, title: "Bulk Production", copy: "Coordination of approved products for larger production quantities." },
          ]} />
          <div className="mt-10"><CtaButton href="/contact#sourcing-request" variant="outline">Discuss a Private-Label Project</CtaButton></div>
        </ServiceBlock>

        <ServiceBlock id="quality-assurance" muted reverse n="05" title="Quality Assurance & Production Coordination" line="Quality should be managed throughout the sourcing process." image={qualityImage} alt="Gloved hands measuring a folded textile product on an inspection table">
          <p>ESS helps communicate agreed product requirements to manufacturing partners and supports quality coordination during production.</p>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              ["Requirement Review", "Confirm product specifications and expectations."],
              ["Pre-Production Coordination", "Align important production requirements before manufacturing begins."],
              ["Production Follow-Up", "Maintain communication regarding production progress and requirements."],
              ["Final Quality Coordination", "Support product checks before shipment according to agreed requirements."],
            ].map(([t, c], i) => (
              <li key={t} className="border-t border-accent/60 pt-4">
                <span className="font-display text-2xl text-accent">0{i + 1}</span>
                <h3 className="mt-1 font-sans text-sm font-semibold text-primary">{t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10"><CtaButton href="/services#quality-assurance" variant="outline">Learn About Quality</CtaButton></div>
        </ServiceBlock>

        <ServiceBlock n="06" title="Packaging Support" line="Prepare products for retail, wholesale or private-label distribution." image={packagingImage} alt="Hands sealing a shipping carton beside plain retail boxes and labels">
          <p>Packaging requirements can be an important part of the sourcing process. ESS can help coordinate available packaging options with manufacturers and packaging partners based on product and buyer requirements. Potential requirements can include:</p>
          <List items={["Retail packaging", "Bulk packaging", "Custom printed packaging", "Labels", "Barcodes where supplied by the buyer", "Product inserts", "Shipping cartons"]} />
        </ServiceBlock>

        <ServiceBlock muted reverse n="07" title="Export & Logistics Support" line="Supporting the journey from factory to shipment." image={tradeImage} alt="Container port with cranes and a departing cargo ship">
          <p>ESS supports buyers and manufacturing partners with coordination around export preparation, shipment requirements and relevant documentation.</p>
          <Cards items={[
            { icon: Workflow, title: "Logistics Coordination" },
            { icon: FileText, title: "Export Documentation Support" },
            { icon: Package, title: "Shipment Preparation" },
            { icon: Truck, title: "Delivery Coordination" },
          ]} />
        </ServiceBlock>

        <ServiceBlock n="08" title="Long-Term Procurement Partnerships" line="Built for repeat sourcing, not only one transaction.">
          <p className="max-w-3xl">For businesses sourcing products regularly, ESS aims to support longer-term procurement relationships by helping maintain communication, manufacturing coordination and continuity across future requirements.</p>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { icon: MessageSquare, t: "Consistent Communication" },
              { icon: Users, t: "Ongoing Supplier Coordination" },
              { icon: Repeat, t: "Support for Repeat Requirements" },
            ].map(({ icon: Icon, t }) => (
              <li key={t} className="flex items-center gap-4 rounded-sm border border-border bg-card p-6">
                <Icon className="h-5 w-5 shrink-0 text-accent" />
                <span className="font-sans text-sm font-semibold text-primary">{t}</span>
              </li>
            ))}
          </ul>
        </ServiceBlock>

        {/* ONE PARTNER */}
        <section className="bg-primary-deep py-24 lg:py-32">
          <div className="container-ess">
            <Reveal>
              <SectionHeading eyebrow="One Point of Coordination" title="Simplify the Sourcing Process" tone="light" />
            </Reveal>
            <div className="mt-16 grid gap-6 lg:grid-cols-2">
              <Reveal className="rounded-sm border border-primary-foreground/15 p-8">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-primary-foreground/60">Without ESS</p>
                <p className="mt-4 text-sm text-primary-foreground/75">The buyer communicates separately with:</p>
                <ul className="mt-6 space-y-3">
                  {partiesWithout.map((p) => (
                    <li key={p} className="flex items-center gap-3 rounded-sm border border-dashed border-primary-foreground/20 px-4 py-3 text-sm text-primary-foreground/80">
                      <Briefcase className="h-4 w-4 text-primary-foreground/50" /> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={120} className="rounded-sm border border-accent/50 bg-primary-foreground/5 p-8">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-accent">With ESS</p>
                <p className="mt-4 text-sm text-primary-foreground/75">The buyer works through one point of contact:</p>
                <div className="mt-6 rounded-sm bg-accent px-5 py-4 text-center font-display text-xl text-accent-foreground">Easy Sourcing Solution</div>
                <p className="mt-4 text-center text-xs uppercase tracking-[0.2em] text-primary-foreground/50">coordinates with independent</p>
                <ul className="mt-4 flex flex-wrap justify-center gap-2">
                  {partiesWithout.map((p) => (
                    <li key={p} className="rounded-sm border border-primary-foreground/20 px-3 py-2 text-xs text-primary-foreground/80">{p}</li>
                  ))}
                </ul>
                <p className="mt-6 text-sm leading-relaxed text-primary-foreground/70">ESS helps coordinate the relevant parties across the sourcing process. These are independent businesses — our role is coordination, not ownership.</p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* WHO WE WORK WITH */}
        <section className="py-24 lg:py-32">
          <div className="container-ess">
            <Reveal>
              <SectionHeading eyebrow="Built for B2B Sourcing" title="Designed for Businesses Buying at Scale" />
            </Reveal>
            <ul className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
              {buyers.map(({ icon: Icon, title }, i) => (
                <Reveal as="li" key={title} delay={(i % 5) * 60} className="rounded-sm border border-border bg-card p-6">
                  <Icon className="h-5 w-5 text-accent" />
                  <h3 className="mt-4 font-sans text-sm font-semibold text-primary">{title}</h3>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="bg-primary py-24 lg:py-28">
          <div className="container-ess text-center">
            <Reveal>
              <h2 className="text-balance text-3xl leading-tight text-primary-foreground sm:text-4xl lg:text-[3rem]">Have a Product You Want to Source?</h2>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/75">
                Share your product, quantity, customization requirements and destination with ESS and
                start exploring suitable sourcing options from Pakistan.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <CtaButton href="/contact#sourcing-request" variant="gold" size="lg">Request a Sourcing Quote <ArrowRight className="h-4 w-4" /></CtaButton>
                <CtaButton to="/how-it-works" variant="ghostLight" size="lg">See How It Works</CtaButton>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
