import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone, User } from "lucide-react";
import { z } from "zod";

import heroImage from "@/assets/wp-trade.jpg";
import { CtaButton } from "@/components/site/CtaButton";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SourcingForm } from "@/components/site/SourcingForm";
import { getCategory } from "@/lib/products";

export const Route = createFileRoute("/contact")({
  validateSearch: z.object({ category: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Contact ESS | Send a Sourcing Request from Pakistan" },
      { name: "description", content: "Contact Easy Sourcing Solution in Karachi, Pakistan. Share your product, quantity, customization and delivery requirements through our B2B sourcing request form." },
      { property: "og:title", content: "Tell Us What You're Looking to Source | Easy Sourcing Solution" },
      { property: "og:description", content: "Send your sourcing requirements to Easy Sourcing Solution, a B2B sourcing partner based in Karachi, Pakistan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const whatsapp = `https://wa.me/971503947208?text=${encodeURIComponent("Hello Easy Sourcing Solution, I would like to discuss a sourcing requirement.")}`;

function ContactPage() {
  const { category } = Route.useSearch();
  const initialCategory = category ? getCategory(category)?.name : undefined;

  const details = [
    { icon: User, label: "Chief Executive Officer", value: <>Muhammad Haseeb Khan</> },
    { icon: MapPin, label: "Address", value: <>I-1-37/4 Nazimabad No. 1,<br />Karachi, Pakistan</> },
    { icon: Mail, label: "Email", value: <a href="mailto:easysourcingsolution@gmail.com" className="break-all hover:text-accent">easysourcingsolution@gmail.com</a> },
    { icon: Phone, label: "Pakistan", value: <a href="tel:+923462816052" className="hover:text-accent">+92 346 2816052</a> },
    { icon: Phone, label: "UAE", value: <a href="tel:+971503947208" className="hover:text-accent">+971 50 394 7208</a> },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden">
          <img src={heroImage} alt="Export cargo and shipping containers prepared for international trade" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
          <div className="hero-overlay absolute inset-0" />
          <div className="container-ess relative py-36">
            <div className="max-w-2xl">
              <span className="eyebrow">Contact ESS</span>
              <h1 className="mt-6 text-balance text-4xl leading-[1.08] text-primary-foreground sm:text-5xl lg:text-6xl">
                Tell Us What You're Looking to Source
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
                Whether you have a specific product requirement, need private-label production, or want to explore sourcing opportunities from Pakistan, share your requirements with Easy Sourcing Solution.
              </p>
              <div className="mt-10">
                <CtaButton href="#sourcing-request" variant="gold" size="lg">Send Your Requirements <ArrowRight className="h-4 w-4" /></CtaButton>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 lg:py-28">
          <div className="container-ess grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start">
            <Reveal>
              <SectionHeading eyebrow="Contact Information" title="Easy Sourcing Solution" copy="Reach the ESS team directly by email or phone, or use the sourcing request form below." />
            </Reveal>
            <Reveal delay={100}>
              <ul className="grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2">
                {details.map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex gap-4 bg-card p-6">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"><Icon className="h-4 w-4" /></span>
                    <div>
                      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-accent">{label}</p>
                      <p className="mt-2 text-sm leading-relaxed text-foreground">{value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section id="sourcing-request" className="scroll-mt-24 bg-secondary/60 py-12 sm:py-24 lg:py-28">
          <div className="container-ess max-w-4xl">
            <Reveal>
              <SectionHeading
                eyebrow="Sourcing Request"
                title="Tell Us What You Need"
                copy="Provide as much information as possible about your requirement. This helps ESS understand your product, quantity, customization and delivery needs before reviewing suitable sourcing options."
              />
            </Reveal>
            <div className="mt-7 sm:mt-12">
              <SourcingForm key={initialCategory ?? "none"} initialCategory={initialCategory} />
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-sm border border-border bg-card p-6 sm:flex-row sm:items-center sm:p-8">
              <p className="font-display text-xl text-primary sm:text-2xl">Prefer to discuss your requirement directly?</p>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm border border-primary/25 px-6 py-3 text-sm font-semibold text-primary transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground">
                <MessageCircle className="h-4 w-4" /> Contact ESS
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
