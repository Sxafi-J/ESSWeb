import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Factory, Globe2, Hammer, Layers, Wheat } from "lucide-react";

import wpHero from "@/assets/wp-hero.jpg";
import wpTrade from "@/assets/wp-trade.jpg";
import catApparel from "@/assets/cat-apparel.jpg";
import catLeather from "@/assets/cat-leather.jpg";
import catSports from "@/assets/cat-sports.jpg";
import catFootwear from "@/assets/cat-footwear.jpg";
import catHomeTextiles from "@/assets/cat-home-textiles.jpg";
import catFood from "@/assets/cat-food.jpg";
import catBags from "@/assets/cat-bags.jpg";
import catIndustrial from "@/assets/cat-industrial.jpg";
import catCamping from "@/assets/cat-camping.jpg";
import catHousehold from "@/assets/cat-household.jpg";
import { CtaButton } from "@/components/site/CtaButton";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/why-pakistan")({
  head: () => ({
    meta: [
      { title: "Why Source from Pakistan | Easy Sourcing Solution" },
      {
        name: "description",
        content:
          "Why international buyers explore Pakistan for sourcing: diverse manufacturing industries, skilled workforce, raw materials and export-oriented production.",
      },
      { property: "og:title", content: "Why Pakistan — A Diverse Manufacturing Base" },
      {
        property: "og:description",
        content:
          "Explore Pakistan's manufacturing ecosystem and how ESS helps international buyers navigate it.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WhyPakistanPage,
});

const industries = [
  { name: "Textiles & Apparel", image: catApparel },
  { name: "Leather & Leather Goods", image: catLeather },
  { name: "Sports Goods", image: catSports },
  { name: "Footwear", slug: "footwear", image: catFootwear },
  { name: "Home Textiles", slug: "home-textiles", image: catHomeTextiles },
  { name: "Food & Agriculture", image: catFood },
  { name: "Bags & Accessories", image: catBags },
  { name: "Industrial Products", image: catIndustrial },
];

const advantages = [
  { icon: Factory, title: "Established Manufacturing Experience", copy: "Pakistan has long-standing production experience across industries such as textiles, apparel, leather, sports goods, food products and related manufacturing sectors." },
  { icon: Hammer, title: "Skilled Workforce", copy: "Manufacturing clusters across the country support specialized craftsmanship and production capabilities." },
  { icon: Wheat, title: "Access to Raw Materials", copy: "Local availability of important materials supports several major manufacturing industries." },
  { icon: Layers, title: "Custom & Bulk Production", copy: "Manufacturing partners may support custom specifications, private-label requirements and volume production, depending on the product category and factory." },
  { icon: Globe2, title: "Export-Oriented Manufacturing", copy: "Many Pakistani manufacturers operate with international buyers and export-market requirements in mind. Capabilities and certifications vary by manufacturer." },
];

const clusters = [
  "Textiles and apparel manufacturing",
  "Sports goods",
  "Leather products",
  "Footwear",
  "Agricultural and food products",
  "Home textiles",
  "Industrial production",
];

const steps = [
  "Understand Your Requirements",
  "Identify Suitable Manufacturers",
  "Coordinate Commercial Discussions",
  "Manage Production & Quality",
  "Support Export Execution",
];

const sectors = [
  { name: "Footwear", slug: "footwear", image: catFootwear },
  { name: "Sports & Fitness", slug: "sports-fitness", image: catSports },
  { name: "Apparel & Workwear", slug: "apparel-workwear", image: catApparel },
  { name: "Home Textiles", slug: "home-textiles", image: catHomeTextiles },
  { name: "Bags & Carry Solutions", slug: "bags-carry-solutions", image: catBags },
  { name: "Camping & Outdoor", slug: "camping-outdoor", image: catCamping },
  { name: "Household Products", slug: "household-products", image: catHousehold },
  { name: "Food Ingredients & Condiments", slug: "food-ingredients-condiments", image: catFood },
];

function WhyPakistanPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* HERO */}
        <section className="relative isolate flex min-h-[80vh] items-center overflow-hidden">
          <img
            src={wpHero}
            alt="Textile factory floor opening onto a loading yard with shipping containers"
            width={1920}
            height={1088}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="hero-overlay absolute inset-0" />
          <div className="container-ess relative py-36">
            <div className="max-w-2xl">
              <span className="eyebrow">Why Pakistan?</span>
              <h1 className="mt-6 text-balance text-4xl leading-[1.08] text-primary-foreground sm:text-5xl lg:text-6xl">
                A Diverse Manufacturing Base with Global Potential
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
                Pakistan has established production capabilities across a wide range of industries,
                supported by manufacturing experience, skilled labour, access to raw materials and a
                long history of export-oriented production.
              </p>
              <div className="mt-10">
                <CtaButton href="#industries" variant="gold" size="lg">
                  Explore Sourcing Opportunities <ArrowRight className="h-4 w-4" />
                </CtaButton>
              </div>
            </div>
          </div>
        </section>

        {/* INDUSTRIES */}
        <section id="industries" className="scroll-mt-24 py-24 lg:py-32">
          <div className="container-ess">
            <Reveal>
              <SectionHeading
                eyebrow="Manufacturing Capability"
                title="Manufacturing Across Diverse Industries"
                copy="Pakistan’s manufacturing ecosystem extends across both consumer and industrial categories, giving international buyers access to a broad range of sourcing possibilities."
              />
            </Reveal>
            <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {industries.map(({ name, image }, i) => (
                <Reveal as="li" key={name} delay={(i % 4) * 70} className="group overflow-hidden rounded-sm border border-border bg-card">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={image} alt={name} width={1024} height={1024} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <h3 className="px-6 py-5 font-sans text-base font-semibold text-primary">{name}</h3>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ADVANTAGES */}
        <section className="bg-secondary/60 py-24 lg:py-32">
          <div className="container-ess">
            <Reveal>
              <SectionHeading eyebrow="Sourcing from Pakistan" title="Why International Buyers Explore Pakistan" />
            </Reveal>
            <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {advantages.map(({ icon: Icon, title, copy }, i) => (
                <Reveal as="li" key={title} delay={(i % 3) * 80} className="rounded-sm border border-border bg-card p-8">
                  <div className="flex items-center justify-between">
                    <Icon className="h-6 w-6 text-accent" />
                    <span className="font-display text-2xl text-accent/70">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 font-sans text-base font-semibold text-primary">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{copy}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* CLUSTERS */}
        <section className="py-24 lg:py-32">
          <div className="container-ess grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <SectionHeading
                eyebrow="Manufacturing Clusters"
                title="Specialized Manufacturing Ecosystems"
                copy="Different areas of Pakistan have developed expertise in different industries over time, creating concentrated pools of suppliers, skills and supporting services. ESS helps buyers identify where a given product category is best sourced."
              />
            </Reveal>
            <Reveal delay={120}>
              <div className="relative rounded-sm border border-border bg-card p-8 sm:p-10">
                <svg viewBox="0 0 200 200" aria-hidden="true" className="pointer-events-none absolute right-4 top-4 h-40 w-40 text-primary/10">
                  <path fill="currentColor" d="M120 10l30 18-6 26 22 14-8 30 18 22-26 10-10 34-30 8-12 20-40-6-18-22 20-14-6-26 24-18 4-30 22-18 6-26z" />
                </svg>
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-accent">
                  Industry associations
                </p>
                <ul className="relative mt-6 divide-y divide-border">
                  {clusters.map((c) => (
                    <li key={c} className="flex items-center gap-4 py-4">
                      <span className="h-2 w-2 rounded-full bg-accent" />
                      <span className="text-sm text-foreground/85">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ESS ADVANTAGE */}
        <section className="bg-primary-deep py-24 lg:py-32">
          <div className="container-ess">
            <Reveal>
              <SectionHeading
                eyebrow="The ESS Advantage"
                title="Pakistan Has the Capability. ESS Helps You Navigate It."
                tone="light"
                copy="The opportunity is not simply finding a manufacturer. The challenge is identifying the right production partner, communicating requirements clearly, managing customization, monitoring quality and coordinating export execution. ESS provides local sourcing support to help international buyers navigate these steps through one point of coordination."
              />
            </Reveal>
            <ol className="mt-16 grid gap-px overflow-hidden rounded-sm bg-primary-foreground/15 sm:grid-cols-2 lg:grid-cols-5">
              {steps.map((s, i) => (
                <Reveal as="li" key={s} delay={i * 70} className="bg-primary-deep px-6 py-8">
                  <span className="font-display text-3xl text-accent">0{i + 1}</span>
                  <h3 className="mt-4 font-sans text-sm font-semibold text-primary-foreground">{s}</h3>
                </Reveal>
              ))}
            </ol>
            <div className="mt-12">
              <CtaButton href="/contact#sourcing-request" variant="gold">
                Discuss Your Requirements <ArrowRight className="h-4 w-4" />
              </CtaButton>
            </div>
          </div>
        </section>

        {/* FEATURED SECTORS */}
        <section className="py-24 lg:py-32">
          <div className="container-ess">
            <Reveal>
              <SectionHeading eyebrow="Featured Sectors" title="Explore Pakistan Through Our Sourcing Categories" />
            </Reveal>
            <ul className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {sectors.map(({ name, slug, image }, i) => (
                <Reveal as="li" key={name} delay={(i % 4) * 60}>
                  <a href={`/products/${slug}`} className="group relative block aspect-square overflow-hidden rounded-sm">
                    <img src={image} alt={name} width={1024} height={1024} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-deep/85 via-primary-deep/10 to-transparent" />
                    <span className="absolute inset-x-4 bottom-4 font-sans text-sm font-semibold text-primary-foreground">{name}</span>
                  </a>
                </Reveal>
              ))}
            </ul>
            <div className="mt-12">
              <CtaButton to="/products" variant="outline">View All Products</CtaButton>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative isolate overflow-hidden py-28 lg:py-36">
          <img src={wpTrade} alt="Container port at dusk with cargo ship departing" width={1920} height={1088} loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover" />
          <div className="hero-overlay absolute inset-0 -z-10" />
          <div className="container-ess text-center">
            <Reveal>
              <h2 className="mx-auto max-w-3xl text-balance text-3xl leading-tight text-primary-foreground sm:text-4xl lg:text-[3rem]">
                Considering Pakistan for Your Next Sourcing Requirement?
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/80">
                Share your product requirements with ESS and explore the manufacturing options
                available through our sourcing network.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <CtaButton href="/contact#sourcing-request" variant="gold" size="lg">
                  Request a Sourcing Quote <ArrowRight className="h-4 w-4" />
                </CtaButton>
                <CtaButton to="/products" variant="ghostLight" size="lg">Explore Products</CtaButton>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
