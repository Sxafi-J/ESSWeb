import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import productsHero from "@/assets/products-hero.jpg";
import { CtaButton } from "@/components/site/CtaButton";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { productCategories } from "@/lib/products";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Product Sourcing Categories | Pakistan Sourcing with ESS" },
      {
        name: "description",
        content:
          "Explore product sourcing categories from Pakistan: footwear, sports, apparel, home textiles, bags, outdoor, grooming, household, plastic and food products.",
      },
      { property: "og:title", content: "What Are You Looking to Source? | Easy Sourcing Solution" },
      {
        property: "og:description",
        content: "B2B product sourcing from Pakistan across ten manufacturing categories, coordinated by ESS.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="relative isolate flex min-h-[75vh] items-center overflow-hidden">
          <img src={productsHero} alt="Assorted product samples including footwear, towels, bags, workwear, spices and kitchenware" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
          <div className="hero-overlay absolute inset-0" />
          <div className="container-ess relative py-36">
            <div className="max-w-2xl">
              <span className="eyebrow">Our Sourcing Categories</span>
              <h1 className="mt-6 text-balance text-4xl leading-[1.08] text-primary-foreground sm:text-5xl lg:text-6xl">
                What Are You Looking to Source?
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
                Easy Sourcing Solution helps international buyers explore products across a broad
                range of Pakistani manufacturing sectors, from footwear, apparel and sports goods to
                home products, outdoor equipment and food ingredients.
              </p>
              <div className="mt-10">
                <CtaButton href="/contact#sourcing-request" variant="gold" size="lg">Send Your Requirements <ArrowRight className="h-4 w-4" /></CtaButton>
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 lg:py-32">
          <div className="container-ess">
            <Reveal>
              <SectionHeading
                eyebrow="Product Sourcing Pakistan"
                title="One Sourcing Partner. Multiple Product Categories."
                copy="Every sourcing requirement is different. ESS works with buyers to understand the product, specifications, quantity, customization requirements and destination before exploring suitable manufacturing options. Products shown on this website represent sourcing categories and examples of products ESS can help explore with relevant manufacturing partners — availability depends on each requirement."
              />
            </Reveal>

            <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {productCategories.map((c, i) => (
                <Reveal as="li" key={c.slug} delay={(i % 3) * 70}>
                  <Link
                    to="/products/$slug"
                    params={{ slug: c.slug }}
                    className="group block h-full overflow-hidden rounded-sm border border-border bg-card shadow-soft transition-shadow duration-300 hover:shadow-lift"
                  >
                    <div className="overflow-hidden">
                      <img src={c.image} alt={c.name} width={1024} height={1024} decoding="async" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <div className="p-7">
                      <span className="font-display text-lg text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <h2 className="mt-2 font-display text-2xl text-primary">{c.name}</h2>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
                      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:text-accent">
                        Explore category <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-secondary/60 py-24 lg:py-28">
          <div className="container-ess grid items-center gap-10 lg:grid-cols-[2fr_1fr]">
            <Reveal>
              <SectionHeading
                eyebrow="Don't See Your Product?"
                title="Tell Us What You Need."
                copy="ESS is not limited to the products displayed on this website. If you have a specific sourcing requirement, share your specifications and our team can explore appropriate sourcing possibilities."
              />
            </Reveal>
            <Reveal delay={120} className="lg:text-right">
              <CtaButton href="/contact#sourcing-request" size="lg">Send Your Requirements <ArrowRight className="h-4 w-4" /></CtaButton>
            </Reveal>
          </div>
        </section>

        <section className="bg-primary py-24 lg:py-28">
          <div className="container-ess text-center">
            <Reveal>
              <h2 className="text-balance text-3xl leading-tight text-primary-foreground sm:text-4xl lg:text-[3rem]">Start Your Next Sourcing Requirement</h2>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/75">
                Share your product, specifications, estimated quantity, customization requirements and destination with ESS.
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
