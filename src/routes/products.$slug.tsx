import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";

import { CtaButton } from "@/components/site/CtaButton";
import { FlowChips } from "@/components/site/FlowChips";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { getCategory, productCategories } from "@/lib/products";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const category = getCategory(params.slug);
    if (!category) throw notFound();
    return { slug: category.slug };
  },
  head: ({ params }) => {
    const c = getCategory(params.slug);
    if (!c) return { meta: [{ title: "Category not found | ESS" }, { name: "robots", content: "noindex" }] };
    return {
      meta: [
        { title: c.metaTitle },
        { name: "description", content: c.metaDescription },
        { property: "og:title", content: c.metaTitle },
        { property: "og:description", content: c.metaDescription },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: CategoryNotFound,
  component: CategoryPage,
});

function CategoryNotFound() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container-ess py-40 text-center">
        <h1 className="text-4xl text-primary">Category not found</h1>
        <div className="mt-8"><CtaButton to="/products">View All Products</CtaButton></div>
      </main>
      <Footer />
    </div>
  );
}

function CategoryPage() {
  const { slug } = Route.useLoaderData();
  const c = getCategory(slug)!;
  const others = productCategories.filter((o) => o.slug !== c.slug);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* HERO */}
        <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden">
          <img src={c.image} alt={c.name} width={1024} height={1024} className="absolute inset-0 h-full w-full object-cover" />
          <div className="hero-overlay absolute inset-0" />
          <div className="container-ess relative py-36">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-primary-foreground/70">
                <li><Link to="/" className="hover:text-accent">Home</Link></li>
                <ChevronRight className="h-3 w-3" />
                <li><Link to="/products" className="hover:text-accent">Products</Link></li>
                <ChevronRight className="h-3 w-3" />
                <li aria-current="page" className="text-primary-foreground">{c.name}</li>
              </ol>
            </nav>
            <div className="max-w-2xl">
              <span className="eyebrow">{c.eyebrow}</span>
              <h1 className="mt-6 text-balance text-4xl leading-[1.08] text-primary-foreground sm:text-5xl lg:text-6xl">{c.headline}</h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">{c.intro}</p>
              <div className="mt-10">
                <CtaButton href={`/contact?category=${c.slug}#sourcing-request`} variant="gold" size="lg">{c.cta} <ArrowRight className="h-4 w-4" /></CtaButton>
              </div>
            </div>
          </div>
        </section>

        {/* INTRO + GROUPS */}
        <section className="py-24 lg:py-32">
          <div className="container-ess">
            <Reveal>
              <SectionHeading
                eyebrow="Sourcing Range"
                title={`${c.name} ESS Can Help You Source`}
                copy="The product types below represent sourcing capabilities explored with relevant manufacturing partners in Pakistan. Availability, options and quantities depend on each requirement and manufacturer."
              />
            </Reveal>
            <div className="mt-16 space-y-16">
              {c.groups.map((g, gi) => (
                <div key={g.title ?? gi}>
                  {g.title ? (
                    <Reveal>
                      <h2 className="flex items-center gap-4 text-2xl text-primary sm:text-3xl">
                        {g.title}
                        <span className="h-px flex-1 bg-border" />
                      </h2>
                    </Reveal>
                  ) : null}
                  <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {g.items.map((item, i) => (
                      <Reveal as="li" key={item} delay={(i % 4) * 50} className="flex min-h-[120px] flex-col justify-between rounded-sm border border-border bg-card p-6 transition-shadow hover:shadow-soft">
                        <span className="font-display text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                        <h3 className="mt-6 font-sans text-base font-semibold text-primary">{item}</h3>
                      </Reveal>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CUSTOMIZATION */}
        {c.customization ? (
          <section className="bg-secondary/60 py-24 lg:py-28">
            <div className="container-ess grid items-center gap-10 lg:grid-cols-[2fr_1fr]">
              <Reveal>
                <SectionHeading eyebrow="Customization" title={c.customization.heading} copy={c.customization.copy} />
              </Reveal>
              <Reveal delay={120} className="lg:text-right">
                <CtaButton href={`/contact?category=${c.slug}#sourcing-request`} variant="outline" size="lg">{c.cta}</CtaButton>
              </Reveal>
            </div>
          </section>
        ) : null}

        {/* PROCESS */}
        <section className="bg-primary-deep py-24 lg:py-28">
          <div className="container-ess">
            <Reveal>
              <SectionHeading eyebrow="How Sourcing Works" title="From Requirement to Shipment" tone="light" copy="ESS coordinates each stage with suitable manufacturing and service partners." />
              <FlowChips tone="light" className="mt-12" steps={["Requirement", "Sourcing", "Quotation", "Sample", "Production", "Quality", "Packaging", "Export"]} />
              <div className="mt-12"><CtaButton to="/how-it-works" variant="ghostLight">See How It Works</CtaButton></div>
            </Reveal>
          </div>
        </section>

        {/* YOUR REQUIREMENT */}
        <section className="py-24 lg:py-28">
          <div className="container-ess grid items-center gap-10 lg:grid-cols-[2fr_1fr]">
            <Reveal>
              <SectionHeading
                eyebrow="Your Requirement"
                title="Need a Specific Product or Specification?"
                copy="Share the product details, estimated quantity, customization requirements, packaging needs and destination with ESS. We can review the requirement and explore suitable sourcing options."
              />
            </Reveal>
            <Reveal delay={120} className="lg:text-right">
              <CtaButton href={`/contact?category=${c.slug}#sourcing-request`} size="lg">Request a Sourcing Quote <ArrowRight className="h-4 w-4" /></CtaButton>
            </Reveal>
          </div>
        </section>

        {/* OTHER CATEGORIES */}
        <section className="bg-secondary/60 py-24 lg:py-28">
          <div className="container-ess">
            <Reveal>
              <SectionHeading eyebrow="Keep Exploring" title="Explore Other Categories" />
            </Reveal>
            <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link to="/products/$slug" params={{ slug: o.slug }} className="group block overflow-hidden rounded-sm border border-border bg-card">
                    <div className="overflow-hidden">
                      <img src={o.image} alt={o.name} width={1024} height={1024} decoding="async" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <p className="px-4 py-4 text-sm font-semibold text-primary group-hover:text-accent">{o.name}</p>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10"><CtaButton to="/products" variant="outline">View All Products</CtaButton></div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
