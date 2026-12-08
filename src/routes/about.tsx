import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ClipboardCheck,
  Compass,
  Handshake,
  Layers,
  PackageCheck,
  Route as RouteIcon,
  Search,
  Ship,
  Sprout,
  Target,
  Users,
  ShieldCheck,
  Wrench,
} from "lucide-react";

import aboutHero from "@/assets/about-hero.jpg";
import aboutWorkshop from "@/assets/about-workshop.jpg";
import { CtaButton } from "@/components/site/CtaButton";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Easy Sourcing Solution | Sourcing Partner in Pakistan" },
      {
        name: "description",
        content:
          "Easy Sourcing Solution is a Pakistan-based sourcing and procurement company connecting international buyers with suitable Pakistani manufacturers.",
      },
      { property: "og:title", content: "About Easy Sourcing Solution" },
      {
        property: "og:description",
        content:
          "Your sourcing partner on the ground in Pakistan — supplier matching, product development, quality coordination and export support.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const roles = [
  { icon: Search, title: "Product Sourcing", copy: "Helping buyers identify appropriate production options based on their requirements." },
  { icon: Handshake, title: "Manufacturer Matching", copy: "Connecting sourcing requirements with suitable manufacturing capabilities." },
  { icon: Wrench, title: "Product Development", copy: "Coordinating specifications, materials, design requirements and customization." },
  { icon: ClipboardCheck, title: "Quality Coordination", copy: "Supporting agreed product requirements through production and quality checks." },
  { icon: PackageCheck, title: "Packaging & Private Label", copy: "Coordinating branding, packaging and private-label production requirements." },
  { icon: Ship, title: "Export Support", copy: "Supporting documentation, logistics coordination and shipment preparation." },
];

const values = [
  { icon: ShieldCheck, title: "Integrity in Business", copy: "We communicate honestly about options, timelines and constraints so buyers can make informed decisions." },
  { icon: Users, title: "Client Focus", copy: "Each engagement begins with understanding the buyer's product, market and commercial priorities." },
  { icon: Layers, title: "Quality First", copy: "Agreed specifications guide our coordination from sampling through to final production." },
  { icon: Sprout, title: "Sustainable Growth", copy: "We favour steady, long-term relationships that create lasting value for buyers and manufacturers alike." },
];

const approach = [
  { icon: Target, title: "Understand the Requirement", copy: "Clarify product, quantity, customization and commercial requirements." },
  { icon: Compass, title: "Identify the Right Route", copy: "Evaluate appropriate manufacturing and sourcing options." },
  { icon: RouteIcon, title: "Coordinate the Execution", copy: "Support communication, production, quality and export requirements." },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* HERO */}
        <section className="relative isolate flex min-h-[80vh] items-center overflow-hidden">
          <img
            src={aboutHero}
            alt="Export warehouse with wrapped pallets being loaded into a shipping container"
            width={1920}
            height={1088}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="hero-overlay absolute inset-0" />
          <div className="container-ess relative py-36">
            <div className="max-w-2xl">
              <span className="eyebrow">About Easy Sourcing Solution</span>
              <h1 className="mt-6 text-balance text-4xl leading-[1.08] text-primary-foreground sm:text-5xl lg:text-6xl">
                Connecting Global Buyers with Pakistan’s Manufacturing Potential
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
                Easy Sourcing Solution is a Pakistan-based sourcing and procurement company helping
                international buyers identify suitable manufacturers, coordinate production, manage
                quality requirements and support export execution.
              </p>
              <div className="mt-10">
                <CtaButton href="/contact#sourcing-request" variant="gold" size="lg">
                  Start a Sourcing Request <ArrowRight className="h-4 w-4" />
                </CtaButton>
              </div>
            </div>
          </div>
        </section>

        {/* WHO WE ARE */}
        <section className="py-24 lg:py-32">
          <div className="container-ess grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <SectionHeading eyebrow="Who We Are" title="Your Sourcing Partner on the Ground in Pakistan" />
              <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
                <p>
                  International sourcing requires more than finding a factory. Buyers need reliable
                  communication, suitable manufacturing capabilities, product understanding, quality
                  oversight and effective coordination.
                </p>
                <p>
                  Easy Sourcing Solution works as a bridge between international buyers and
                  Pakistan’s manufacturing ecosystem.
                </p>
                <p>
                  We help clients navigate sourcing requirements from initial product discussions
                  through supplier matching, customization, production coordination, quality
                  management, packaging and export support.
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <img
                src={aboutWorkshop}
                alt="Craftsman's hands stitching a leather bag on a workshop bench"
                width={1280}
                height={1024}
                loading="lazy"
                className="aspect-[5/4] w-full rounded-sm object-cover shadow-lift"
              />
            </Reveal>
          </div>
        </section>

        {/* OUR ROLE */}
        <section className="bg-secondary/60 py-24 lg:py-32">
          <div className="container-ess">
            <Reveal>
              <SectionHeading
                eyebrow="What ESS Does"
                title="One Point of Coordination Across the Sourcing Process"
                copy="ESS coordinates each of these activities with relevant manufacturing and service partners, giving buyers a single, accountable point of contact."
              />
            </Reveal>
            <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {roles.map(({ icon: Icon, title, copy }, i) => (
                <Reveal as="li" key={title} delay={(i % 3) * 80} className="rounded-sm border border-border bg-card p-8">
                  <Icon className="h-6 w-6 text-accent" />
                  <h3 className="mt-5 font-sans text-base font-semibold text-primary">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{copy}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* VISION & MISSION */}
        <section className="py-24 lg:py-32">
          <div className="container-ess grid gap-16 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <SectionHeading
                eyebrow="Our Vision"
                title="Building a Stronger Bridge Between Pakistan and Global Markets"
                copy="Our vision is to make sourcing from Pakistan more accessible, structured and reliable for international buyers while creating long-term opportunities between global businesses and capable Pakistani manufacturers."
              />
            </Reveal>
            <Reveal delay={120}>
              <SectionHeading
                eyebrow="Our Mission"
                title="Making International Sourcing Clearer and More Manageable"
                copy="Our mission is to understand each buyer’s requirements, identify appropriate sourcing options, coordinate effectively with manufacturing partners and help manage the sourcing journey with transparency, communication and attention to quality."
              />
            </Reveal>
          </div>
        </section>

        {/* VALUES */}
        <section className="bg-primary-deep py-24 lg:py-32">
          <div className="container-ess">
            <Reveal>
              <SectionHeading eyebrow="Core Values" title="How We Approach Every Sourcing Relationship" tone="light" />
            </Reveal>
            <ul className="mt-16 grid gap-px overflow-hidden rounded-sm bg-primary-foreground/15 md:grid-cols-2 lg:grid-cols-4">
              {values.map(({ icon: Icon, title, copy }, i) => (
                <Reveal as="li" key={title} delay={i * 80} className="bg-primary-deep px-8 py-10">
                  <Icon className="h-6 w-6 text-accent" />
                  <h3 className="mt-5 font-sans text-base font-semibold text-primary-foreground">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-primary-foreground/70">{copy}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* APPROACH */}
        <section className="py-24 lg:py-32">
          <div className="container-ess">
            <Reveal>
              <SectionHeading
                eyebrow="Our Approach"
                title="Built Around Long-Term Business Relationships"
                copy="ESS is designed around partnership rather than one-off transactions. We aim to understand the buyer’s product, commercial requirements and long-term objectives so that sourcing decisions can be made with greater clarity and consistency."
              />
            </Reveal>
            <ol className="mt-16 grid gap-10 md:grid-cols-3">
              {approach.map(({ icon: Icon, title, copy }, i) => (
                <Reveal as="li" key={title} delay={i * 100} className="border-t border-accent/60 pt-8">
                  <span className="font-display text-3xl text-accent">0{i + 1}</span>
                  <div className="mt-4 flex items-center gap-3">
                    <Icon className="h-5 w-5 text-primary" />
                    <h3 className="font-sans text-base font-semibold text-primary">{title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{copy}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* CEO MESSAGE */}
        <section className="bg-secondary/60 py-24 lg:py-32">
          <div className="container-ess">
            <Reveal className="mx-auto max-w-3xl">
              <span className="eyebrow">A Message from Our CEO</span>
              <span className="mt-6 block font-display text-7xl leading-none text-accent">“</span>
              <div className="space-y-6 font-display text-xl leading-relaxed text-primary sm:text-2xl">
                <p>
                  At Easy Sourcing Solution, our purpose is simple: to make sourcing from Pakistan
                  reliable, transparent and effortless for our clients.
                </p>
                <p>
                  Pakistan has exceptional manufacturing capabilities across a wide range of
                  industries. Our role is to connect that potential with businesses around the world
                  while ensuring that quality, communication and reliability remain at the heart of
                  every transaction.
                </p>
                <p>
                  We do not see ourselves simply as a sourcing company. We aim to become an extension
                  of our clients’ businesses — understanding their requirements, identifying the
                  right manufacturing partners, overseeing quality and supporting them from initial
                  sourcing through to final shipment.
                </p>
                <p>
                  Our focus is on building long-term relationships based on trust, consistency and
                  shared growth.
                </p>
              </div>
              <div className="mt-10 border-t border-border pt-6">
                <p className="font-sans text-base font-semibold text-primary">Muhammad Haseeb Khan</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Chief Executive Officer, Easy Sourcing Solution
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="bg-primary py-24 lg:py-28">
          <div className="container-ess text-center">
            <Reveal>
              <h2 className="text-balance text-3xl leading-tight text-primary-foreground sm:text-4xl lg:text-[3rem]">
                Looking for a Reliable Sourcing Partner in Pakistan?
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/75">
                Tell us what you are looking to source and let ESS help you explore suitable
                manufacturing options.
              </p>
              <div className="mt-10 flex justify-center">
                <CtaButton href="/contact#sourcing-request" variant="gold" size="lg">
                  Request a Sourcing Quote <ArrowRight className="h-4 w-4" />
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
