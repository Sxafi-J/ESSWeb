import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  ClipboardCheck,
  Factory,
  Globe2,
  Handshake,
  PackageCheck,
  Ship,
  ShieldCheck,
  Sparkles,
  Tags,
} from "lucide-react";

import heroImage from "@/assets/hero-sourcing.jpg";
import introImage from "@/assets/intro-partner.jpg";
import privateLabelImage from "@/assets/private-label.jpg";
import whyPakistanImage from "@/assets/why-pakistan.jpg";
import catFootwear from "@/assets/cat-footwear.jpg";
import catSports from "@/assets/cat-sports.jpg";
import catApparel from "@/assets/cat-apparel.jpg";
import catHomeTextiles from "@/assets/cat-home-textiles.jpg";
import catBags from "@/assets/cat-bags.jpg";
import catCamping from "@/assets/cat-camping.jpg";
import catGrooming from "@/assets/cat-grooming.jpg";
import catHousehold from "@/assets/cat-household.jpg";
import catPlastic from "@/assets/cat-plastic.jpg";
import catFood from "@/assets/cat-food.jpg";

import { CtaButton } from "@/components/site/CtaButton";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Easy Sourcing Solution | B2B Sourcing Partner in Pakistan" },
      {
        name: "description",
        content:
          "Easy Sourcing Solution connects international buyers with trusted Pakistani manufacturers and supports sourcing, customization, quality and export coordination.",
      },
      {
        property: "og:title",
        content: "Easy Sourcing Solution | B2B Sourcing Partner in Pakistan",
      },
      {
        property: "og:description",
        content:
          "Source from Pakistan with confidence. Supplier matching, custom manufacturing, private label, quality oversight and export support.",
      },
    ],
  }),
  component: Home,
});

const trustIndicators = [
  { label: "Vetted Manufacturers", icon: BadgeCheck },
  { label: "Quality Assurance", icon: ShieldCheck },
  { label: "Private Label", icon: Tags },
  { label: "Export Support", icon: Ship },
];

const categories = [
  { name: "Footwear", slug: "footwear", image: catFootwear },
  { name: "Sports & Fitness", slug: "sports-fitness", image: catSports },
  { name: "Apparel & Workwear", slug: "apparel-workwear", image: catApparel },
  { name: "Home Textiles", slug: "home-textiles", image: catHomeTextiles },
  { name: "Bags & Carry Solutions", slug: "bags-carry-solutions", image: catBags },
  { name: "Camping & Outdoor", slug: "camping-outdoor", image: catCamping },
  { name: "Grooming Products", slug: "grooming-products", image: catGrooming },
  { name: "Household Products", slug: "household-products", image: catHousehold },
  { name: "Plastic Products", slug: "plastic-products", image: catPlastic },
  { name: "Food Ingredients & Condiments", slug: "food-ingredients-condiments", image: catFood },
];

const services = [
  {
    number: "01",
    title: "Product Sourcing",
    copy: "Identify appropriate manufacturing options based on product requirements, quantity and commercial objectives.",
  },
  {
    number: "02",
    title: "Supplier Verification",
    copy: "Work with suitable manufacturing partners and reduce the uncertainty of sourcing remotely.",
  },
  {
    number: "03",
    title: "Custom Manufacturing",
    copy: "Coordinate product specifications, materials, designs and customized production requirements.",
  },
  {
    number: "04",
    title: "Private Label & Packaging",
    copy: "Support branded products, packaging requirements and private-label production.",
  },
  {
    number: "05",
    title: "Quality Assurance",
    copy: "Coordinate quality checks and production oversight throughout the sourcing process.",
  },
  {
    number: "06",
    title: "Export & Logistics Support",
    copy: "Support documentation, shipment coordination and international delivery requirements.",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell Us What You Need",
    copy: "Share your product, specifications, quantity and destination.",
  },
  {
    number: "02",
    title: "Supplier Matching",
    copy: "ESS identifies appropriate manufacturing options.",
  },
  {
    number: "03",
    title: "Quotation & Sampling",
    copy: "Review pricing, production requirements and samples where applicable.",
  },
  {
    number: "04",
    title: "Production",
    copy: "Manufacturing begins once specifications and commercial terms are agreed.",
  },
  {
    number: "05",
    title: "Quality Control",
    copy: "Quality checks are coordinated before shipment.",
  },
  {
    number: "06",
    title: "Packaging & Export",
    copy: "Packaging, documentation and shipment coordination are completed.",
  },
];

const advantages = [
  { title: "Local Market Expertise", icon: Globe2 },
  { title: "Suitable Manufacturing Partners", icon: Factory },
  { title: "Competitive Sourcing", icon: Handshake },
  { title: "Quality Oversight", icon: ShieldCheck },
  { title: "Custom & Private-Label Support", icon: Sparkles },
  { title: "Export Coordination", icon: Ship },
];

const industries = [
  "Textiles",
  "Apparel",
  "Leather",
  "Sports Goods",
  "Footwear",
  "Home Textiles",
  "Food & Agriculture",
  "Industrial Products",
];

const capabilities = [
  { title: "Custom Designs", icon: Sparkles },
  { title: "Materials & Specifications", icon: Boxes },
  { title: "Branding", icon: Tags },
  { title: "Packaging", icon: PackageCheck },
  { title: "Bulk Production", icon: Factory },
];

const qualityStages = [
  {
    title: "Requirement Review",
    copy: "Product specifications and buyer expectations are documented before production planning.",
  },
  {
    title: "Production Monitoring",
    copy: "Production progress is followed up with the manufacturing partner.",
  },
  {
    title: "Quality Inspection",
    copy: "Agreed quality checks are coordinated against the confirmed specifications.",
  },
  {
    title: "Shipment Approval",
    copy: "Goods move forward for packing and export once checks are completed.",
  },
];

function Home() {
  return (
    <div id="top" className="min-h-screen bg-background">
      <Header />
      <main>
        {/* SECTION 1 — HERO */}
        <section className="relative isolate flex min-h-[92vh] items-center overflow-hidden">
          <img
            src={heroImage}
            alt="Textile manufacturing floor with sewing machines and stacked finished fabric"
            width={1920}
            height={1088}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="hero-overlay absolute inset-0" />
          <div className="container-ess relative py-36">
            <div className="max-w-2xl">
              <span className="eyebrow">Your Trusted Sourcing Partner from Pakistan</span>
              <h1 className="mt-6 text-balance text-4xl leading-[1.08] text-primary-foreground sm:text-5xl lg:text-6xl">
                Source from Pakistan.
                <br />
                With Confidence.
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
                Easy Sourcing Solution connects international buyers with trusted Pakistani
                manufacturers and helps manage sourcing, customization, quality and export
                coordination from enquiry to shipment.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <CtaButton href="/contact#sourcing-request" variant="gold" size="lg">
                  Request a Sourcing Quote <ArrowRight className="h-4 w-4" />
                </CtaButton>
                <CtaButton to="/products" variant="ghostLight" size="lg">
                  Explore Products
                </CtaButton>
              </div>
            </div>

            <ul className="mt-20 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-sm border border-primary-foreground/15 bg-primary-foreground/15 lg:grid-cols-4">
              {trustIndicators.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="flex items-center gap-3 bg-primary-deep/60 px-5 py-5 backdrop-blur-sm"
                >
                  <Icon className="h-5 w-5 shrink-0 text-accent" />
                  <span className="text-sm font-medium text-primary-foreground">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SECTION 2 — INTRODUCTION */}
        <section id="about" className="scroll-mt-24 py-24 lg:py-32">
          <div className="container-ess grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <SectionHeading
                eyebrow="Your Sourcing Partner in Pakistan"
                title="One Partner. Multiple Manufacturing Possibilities."
                copy="International sourcing becomes easier when you have the right team on the ground. ESS works with manufacturing partners across Pakistan to help buyers identify suitable suppliers, develop products, coordinate production, manage quality and support export execution."
              />
              <div className="mt-10">
                <CtaButton href="#why-ess" variant="outline">
                  About ESS <ArrowRight className="h-4 w-4" />
                </CtaButton>
              </div>
            </Reveal>

            <Reveal delay={120} className="relative">
              <div className="absolute -left-5 -top-5 hidden h-32 w-32 border-l-2 border-t-2 border-accent/60 lg:block" />
              <img
                src={introImage}
                alt="Hands reviewing a product specification sheet beside ceramic and textile samples"
                width={1280}
                height={1024}
                loading="lazy"
                className="relative aspect-[4/5] w-full rounded-sm object-cover shadow-lift"
              />
            </Reveal>
          </div>
        </section>

        {/* SECTION 3 — PRODUCT CATEGORIES */}
        <section id="products" className="scroll-mt-24 bg-secondary/60 py-24 lg:py-32">
          <div className="container-ess">
            <Reveal>
              <SectionHeading
                eyebrow="What Can We Source?"
                title="Explore Our Sourcing Categories"
                align="center"
              />
            </Reveal>

            <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {categories.map((category, index) => (
                <Reveal
                  as="li"
                  key={category.name}
                  delay={(index % 5) * 70}
                  className="group relative overflow-hidden rounded-sm bg-card shadow-soft transition-shadow duration-300 hover:shadow-lift"
                >
                  <a href={`/products/${category.slug}`} className="block">
                    <div className="overflow-hidden">
                      <img
                        src={category.image}
                        alt={category.name}
                        width={912}
                        height={736}
                        loading="lazy"
                        className="aspect-[5/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3 px-5 py-5">
                      <h3 className="font-sans text-sm font-semibold text-primary">
                        {category.name}
                      </h3>
                      <ArrowRight className="h-4 w-4 shrink-0 text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </div>
                  </a>
                </Reveal>
              ))}
            </ul>

            <div className="mt-14 text-center">
              <CtaButton to="/products" variant="outline">
                View All Products
              </CtaButton>
            </div>
          </div>
        </section>

        {/* SECTION 4 — SERVICES */}
        <section id="services" className="scroll-mt-24 py-24 lg:py-32">
          <div className="container-ess">
            <Reveal>
              <SectionHeading eyebrow="End-to-End Sourcing" title="More Than Finding a Factory" />
            </Reveal>

            <ul className="mt-16 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <Reveal
                  as="li"
                  key={service.number}
                  delay={(index % 3) * 80}
                  className="group bg-card p-9 transition-colors duration-300 hover:bg-secondary/70"
                >
                  <span className="font-display text-3xl text-accent">{service.number}</span>
                  <h3 className="mt-5 font-sans text-base font-semibold text-primary">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.copy}
                  </p>
                </Reveal>
              ))}
            </ul>

            <div className="mt-14">
              <CtaButton href="/contact#sourcing-request" variant="outline">
                Explore Our Services
              </CtaButton>
            </div>
          </div>
        </section>

        {/* SECTION 5 — HOW IT WORKS */}
        <section id="how-it-works" className="scroll-mt-24 bg-secondary/60 py-24 lg:py-32">
          <div className="container-ess">
            <Reveal>
              <SectionHeading
                eyebrow="Our Process"
                title="From Requirement to Shipment"
                align="center"
              />
            </Reveal>

            <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
              {steps.map((step, index) => (
                <Reveal as="li" key={step.number} delay={index * 70} className="relative lg:pt-8">
                  <span className="absolute left-0 top-0 hidden h-px w-full bg-border lg:block" />
                  <span className="absolute left-0 top-0 hidden h-2 w-2 -translate-y-1/2 rounded-full bg-accent lg:block" />
                  <span className="font-display text-2xl text-accent">{step.number}</span>
                  <h3 className="mt-3 font-sans text-sm font-semibold text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.copy}</p>
                </Reveal>
              ))}
            </ol>

            <div className="mt-16 text-center">
              <CtaButton href="/contact#sourcing-request">Start a Sourcing Request</CtaButton>
            </div>
          </div>
        </section>

        {/* SECTION 6 — WHY ESS */}
        <section id="why-ess" className="scroll-mt-24 bg-primary-deep py-24 lg:py-32">
          <div className="container-ess">
            <Reveal>
              <SectionHeading
                eyebrow="Why Easy Sourcing Solution?"
                title="Your Team on the Ground."
                tone="light"
                copy="Sourcing internationally involves more than finding a supplier. ESS helps coordinate manufacturers, communication, quality, customization and export requirements through one sourcing relationship."
              />
            </Reveal>

            <ul className="mt-16 grid gap-px overflow-hidden rounded-sm bg-primary-foreground/15 md:grid-cols-2 lg:grid-cols-3">
              {advantages.map(({ title, icon: Icon }, index) => (
                <Reveal
                  as="li"
                  key={title}
                  delay={(index % 3) * 80}
                  className="bg-primary-deep px-8 py-10"
                >
                  <Icon className="h-6 w-6 text-accent" />
                  <h3 className="mt-5 font-sans text-base font-semibold text-primary-foreground">
                    {title}
                  </h3>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* SECTION 7 — WHY PAKISTAN */}
        <section id="why-pakistan" className="scroll-mt-24 py-24 lg:py-32">
          <div className="container-ess grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal className="order-2 lg:order-1">
              <img
                src={whyPakistanImage}
                alt="Container ship berthed at an international cargo port at sunrise"
                width={1600}
                height={912}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-sm object-cover shadow-lift"
              />
            </Reveal>

            <Reveal delay={120} className="order-1 lg:order-2">
              <SectionHeading
                eyebrow="Why Pakistan?"
                title="Manufacturing Capability Across Diverse Industries"
                copy="Pakistan has established manufacturing capabilities across sectors including textiles, apparel, leather goods, sports products, footwear, home textiles, agricultural products and selected industrial goods. ESS helps international buyers navigate this manufacturing ecosystem through local sourcing support."
              />
              <ul className="mt-10 flex flex-wrap gap-3">
                {industries.map((industry) => (
                  <li
                    key={industry}
                    className="rounded-sm border border-border bg-card px-4 py-2 text-sm text-foreground/80"
                  >
                    {industry}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <CtaButton to="/why-pakistan" variant="outline">
                  Discover Why Pakistan
                </CtaButton>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SECTION 8 — PRIVATE LABEL */}
        <section id="insights" className="scroll-mt-24 bg-secondary/60 py-24 lg:py-32">
          <div className="container-ess grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <SectionHeading
                eyebrow="Build Your Brand"
                title="Private Label & Custom Manufacturing"
                copy="From product specifications and materials to branding and packaging, ESS can help coordinate customized production with appropriate manufacturing partners."
              />
              <ul className="mt-10 grid gap-4 sm:grid-cols-2">
                {capabilities.map(({ title, icon: Icon }) => (
                  <li key={title} className="flex items-center gap-3">
                    <Icon className="h-5 w-5 shrink-0 text-accent" />
                    <span className="text-sm font-medium text-foreground/85">{title}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <CtaButton href="/contact#sourcing-request">Discuss Your Product</CtaButton>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <img
                src={privateLabelImage}
                alt="Unbranded premium packaging boxes, pouches and blank labels"
                width={1408}
                height={1008}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-sm object-cover shadow-lift"
              />
            </Reveal>
          </div>
        </section>

        {/* SECTION 9 — QUALITY */}
        <section id="quality" className="scroll-mt-24 py-24 lg:py-32">
          <div className="container-ess">
            <Reveal>
              <SectionHeading
                eyebrow="Quality Assurance"
                title="Quality Should Be Managed, Not Assumed."
                copy="ESS supports buyers by coordinating quality requirements and production checks with manufacturing partners, so expectations are agreed early and followed through to shipment."
              />
            </Reveal>

            <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {qualityStages.map((stage, index) => (
                <Reveal
                  as="li"
                  key={stage.title}
                  delay={index * 80}
                  className="rounded-sm border border-border bg-card p-8 shadow-soft"
                >
                  <ClipboardCheck className="h-5 w-5 text-accent" />
                  <h3 className="mt-5 font-sans text-base font-semibold text-primary">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {stage.copy}
                  </p>
                </Reveal>
              ))}
            </ol>

            <div className="mt-14">
              <CtaButton href="/contact#sourcing-request" variant="outline">
                Learn About Quality
              </CtaButton>
            </div>
          </div>
        </section>

        {/* SECTION 10 — FINAL CTA */}
        <section id="contact" className="scroll-mt-24 bg-primary py-24 lg:py-28">
          <div className="container-ess text-center">
            <Reveal>
              <h2 className="text-balance text-3xl leading-tight text-primary-foreground sm:text-4xl lg:text-[3rem]">
                Looking for a Product from Pakistan?
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/75">
                Tell us what you need and let ESS help identify the right sourcing approach,
                manufacturing partner and production solution.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <CtaButton href="/contact#sourcing-request" variant="gold" size="lg">
                  Request a Sourcing Quote <ArrowRight className="h-4 w-4" />
                </CtaButton>
                <CtaButton href="/contact#sourcing-request" variant="ghostLight" size="lg">
                  Send Your Requirements
                </CtaButton>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
