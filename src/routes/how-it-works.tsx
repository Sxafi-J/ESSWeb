import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, Upload } from "lucide-react";
import type { ReactNode } from "react";

import hiwHero from "@/assets/hiw-hero.jpg";

import { CtaButton } from "@/components/site/CtaButton";
import { FlowChips } from "@/components/site/FlowChips";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works | Sourcing from Pakistan with ESS" },
      {
        name: "description",
        content:
          "A clear sourcing process from product requirement to shipment: requirement review, manufacturer matching, quotation, sampling, production, quality, packaging and export.",
      },
      { property: "og:title", content: "How It Works — From Product Requirement to Shipment" },
      { property: "og:description", content: "See what happens after you contact Easy Sourcing Solution." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HowItWorksPage,
});

function Tags({ items, label }: { items: string[]; label?: string }) {
  return (
    <div className="mt-6">
      {label ? <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-accent">{label}</p> : null}
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.map((i) => (
          <li key={i} className="rounded-sm border border-border bg-card px-3 py-1.5 text-xs text-foreground/80">{i}</li>
        ))}
      </ul>
    </div>
  );
}

type Step = { title: string; body: ReactNode };

const steps: Step[] = [
  {
    title: "Tell Us What You Need",
    body: (
      <>
        <p>Share the product you are looking for along with as much information as possible.</p>
        <Tags label="Helpful information" items={["Product or category", "Specifications", "Estimated quantity", "Customization requirements", "Packaging requirements", "Destination country", "Target timeline", "Target price (optional)"]} />
        <div className="mt-5 flex items-start gap-3 text-sm text-muted-foreground">
          <Upload className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          You can also share product images, reference photos, technical files, product specifications and existing packaging references.
        </div>
        <div className="mt-6"><CtaButton href="/contact#sourcing-request" size="sm">Submit Your Requirements <ArrowRight className="h-4 w-4" /></CtaButton></div>
      </>
    ),
  },
  {
    title: "Requirement Review",
    body: (
      <>
        <p>ESS reviews the sourcing requirement to understand the product, manufacturing needs, customization requirements and commercial considerations.</p>
        <Tags items={["Product", "Specification", "Quantity", "Customization", "Destination", "Timeline"]} />
      </>
    ),
  },
  {
    title: "Manufacturer Matching",
    body: (
      <>
        <p>ESS explores suitable manufacturing options within its sourcing network and discusses the requirement with relevant suppliers. Not every requirement will have a suitable match — manufacturer suitability depends on:</p>
        <Tags items={["Product type", "Manufacturing capability", "Order quantity", "Customization", "Commercial requirements"]} />
      </>
    ),
  },
  {
    title: "Quotation & Commercial Review",
    body: (
      <>
        <p>Available sourcing options can then be presented for review, including relevant commercial and production information. Details vary by product and manufacturer, and may include:</p>
        <Tags items={["Pricing", "MOQ", "Customization options", "Production timeline", "Packaging options", "Payment requirements"]} />
      </>
    ),
  },
  {
    title: "Sampling & Confirmation",
    body: (
      <>
        <p>Where samples are applicable, a sample or product reference can be reviewed before moving into bulk production. Not every product or order requires sampling.</p>
        <FlowChips className="mt-6" steps={["Sample Requirement", "Sample Coordination", "Buyer Review", "Approval"]} />
      </>
    ),
  },
  {
    title: "Production Coordination",
    body: (
      <>
        <p>Once product requirements and commercial terms are confirmed, manufacturing can begin with the selected production partner. ESS supports communication and coordination throughout the agreed production process.</p>
        <Tags items={["Production Start", "Progress Communication", "Requirement Coordination", "Production Completion"]} />
      </>
    ),
  },
  {
    title: "Quality Coordination",
    body: (
      <>
        <p>Before shipment, agreed product requirements can be reviewed through the appropriate quality process for the specific sourcing project.</p>
        <Tags items={["Specifications", "Appearance", "Quantity", "Packaging", "Agreed Requirements"]} />
      </>
    ),
  },
  {
    title: "Packaging & Shipment Preparation",
    body: (
      <>
        <p>Products are prepared according to agreed packaging requirements while export and shipment arrangements are coordinated.</p>
        <Tags items={["Packaging", "Export Documents", "Shipment Preparation", "Logistics Coordination"]} />
      </>
    ),
  },
  {
    title: "Shipment",
    body: (
      <>
        <p>Once production, quality requirements and shipment preparation are complete, the goods move into the agreed export process.</p>
      </>
    ),
  },
  {
    title: "Ongoing Sourcing Support",
    body: <p>ESS aims to support long-term sourcing relationships, helping repeat buyers coordinate future requirements and additional sourcing opportunities.</p>,
  },
];

const checklist = [
  "Product name", "Reference image", "Dimensions or specifications", "Material preference", "Required quantity",
  "Branding requirements", "Packaging requirements", "Target market", "Destination", "Required timeline",
];

function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* HERO */}
        <section className="relative isolate flex min-h-[80vh] items-center overflow-hidden">
          <img src={hiwHero} alt="Aerial view of factories and a container truck on the road to a cargo port" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
          <div className="hero-overlay absolute inset-0" />
          <div className="container-ess relative py-36">
            <div className="max-w-2xl">
              <span className="eyebrow">How It Works</span>
              <h1 className="mt-6 text-balance text-4xl leading-[1.08] text-primary-foreground sm:text-5xl lg:text-6xl">
                From Product Requirement to Shipment
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
                ESS helps coordinate the sourcing journey from initial requirements and supplier
                matching through production, quality, packaging and export support.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <CtaButton href="/contact#sourcing-request" variant="gold" size="lg">Start Your Sourcing Request <ArrowRight className="h-4 w-4" /></CtaButton>
                <CtaButton to="/services" variant="ghostLight" size="lg">Explore Our Services</CtaButton>
              </div>
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section className="py-24 lg:py-32">
          <div className="container-ess">
            <Reveal>
              <SectionHeading
                eyebrow="The Process"
                title="A Clear Sourcing Process"
                copy="Every sourcing project is different, but the process generally follows a structured path designed to help buyers understand their options, confirm requirements and coordinate production effectively."
              />
            </Reveal>
            <ol className="relative mt-16 max-w-4xl">
              <span aria-hidden className="absolute bottom-0 left-6 top-0 w-px bg-border sm:left-8" />
              {steps.map((s, i) => (
                <Reveal as="li" key={s.title} className="relative pb-14 pl-16 last:pb-0 sm:pl-24">
                  <span className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-accent bg-background font-display text-lg text-primary sm:h-16 sm:w-16 sm:text-2xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="pt-2 text-2xl leading-tight text-primary sm:pt-4 sm:text-3xl">{s.title}</h2>
                  <div className="mt-4 text-base leading-relaxed text-muted-foreground">{s.body}</div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* SUMMARY FLOW */}
        <section className="bg-secondary/60 py-20 lg:py-24">
          <div className="container-ess">
            <Reveal>
              <span className="eyebrow">At a Glance</span>
              <FlowChips className="mt-8" steps={["Requirement", "Sourcing", "Quotation", "Sample", "Production", "Quality", "Packaging", "Export"]} />
            </Reveal>
          </div>
        </section>

        {/* WHAT TO SEND */}
        <section className="py-24 lg:py-32">
          <div className="container-ess grid gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <SectionHeading
                eyebrow="Prepare Your Enquiry"
                title="The More Detail You Provide, the Better We Can Understand Your Requirement"
                copy="Having the following information ready will help ESS review your request and explore suitable sourcing options more efficiently."
              />
            </Reveal>
            <Reveal delay={120}>
              <ul className="grid gap-3 rounded-sm border border-border bg-card p-8 sm:grid-cols-2">
                {checklist.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm text-foreground/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary-deep py-24 lg:py-28">
          <div className="container-ess text-center">
            <Reveal>
              <h2 className="text-balance text-3xl leading-tight text-primary-foreground sm:text-4xl lg:text-[3rem]">Ready to Start?</h2>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/75">
                Send us your sourcing requirement and provide as much detail as possible. ESS can then
                review the request and explore suitable sourcing options.
              </p>
              <div className="mt-10 flex justify-center">
                <CtaButton href="/contact#sourcing-request" variant="gold" size="lg">Request a Sourcing Quote <ArrowRight className="h-4 w-4" /></CtaButton>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
