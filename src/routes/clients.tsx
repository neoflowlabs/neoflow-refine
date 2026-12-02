import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Factory,
  Store,
  Hotel,
  Truck,
  GraduationCap,
  Stethoscope,
  Landmark,
  Building2,
} from "lucide-react";
import { FEATURED } from "@/lib/projects";

export const Route = createFileRoute("/clients")({
  head: () => ({
    meta: [
      { title: "Industries & Clients | NeoFlow Labs" },
      {
        name: "description",
        content:
          "NeoFlow Labs builds digital systems for manufacturing, education, tourism, retail, healthcare and more across Sri Lanka, including International Talent Association (ITA).",
      },
      { property: "og:title", content: "Industries & Clients | NeoFlow Labs" },
      { property: "og:description", content: "Who we build for, and what changed for their teams." },
    ],
  }),
  component: ClientsPage,
});

const INDUSTRIES = [
  { icon: <Factory />, name: "Manufacturing & production", note: "Order intake, costing, gate passes, production counters", slug: "garment-order-management" },
  { icon: <GraduationCap />, name: "Education & training", note: "Student inquiries, payments, learning platforms", slug: "ita-payment-management" },
  { icon: <Hotel />, name: "Hospitality & tourism", note: "Itineraries, bookings, guest communication", slug: "tour-operations-platform" },
  { icon: <Store />, name: "Retail & distribution", note: "WhatsApp ordering, POS, stock and delivery tracking", slug: "pos-system" },
  { icon: <Stethoscope />, name: "Healthcare & clinics", note: "Appointments, patient records, reminders", slug: "clinic-management-system" },
  { icon: <Truck />, name: "Logistics & transport", note: "Job tracking, field apps, delivery updates" },
  { icon: <Landmark />, name: "Financial services", note: "Lead management, follow-ups, reporting" },
  { icon: <Building2 />, name: "Construction & real estate", note: "Project tracking, site reporting, approvals" },
] as const;

function ClientsPage() {
  const ita = FEATURED.filter((p) => p.client.includes("ITA"));
  const withResults = FEATURED.filter((p) => p.results);

  return (
    <>
      <section className="bg-hero">
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-primary mb-4">Industries &amp; clients</p>
          <h1 className="text-4xl md:text-6xl leading-[1.08] max-w-4xl">
            Built for the way Sri Lankan businesses actually work
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">
            We work with owners, managers and teams across manufacturing, education, tourism, retail and
            more. The industries differ, but the goal is the same: tools that make their people more
            effective.
          </p>
        </div>
      </section>

      {/* INDUSTRIES */}
      <div className="section-light">
      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-6">Industries we serve</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {INDUSTRIES.map((i) => {
            const inner = (
              <>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">{i.icon}</div>
                <h3 className="mt-4 text-lg leading-snug">{i.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{i.note}</p>
                {"slug" in i && (
                  <span className="mt-4 inline-flex items-center gap-1 text-xs text-muted-foreground group-hover:text-primary">
                    See an example <ArrowRight size={12} />
                  </span>
                )}
              </>
            );
            return "slug" in i ? (
              <Link
                key={i.name}
                to="/projects/$slug"
                params={{ slug: i.slug }}
                className="group rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-primary/50"
              >
                {inner}
              </Link>
            ) : (
              <div key={i.name} className="rounded-2xl border border-border/70 bg-card p-6">{inner}</div>
            );
          })}
        </div>
      </section>
      </div>

      {/* CLIENT SPOTLIGHT */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Client spotlight</p>
        <div className="rounded-3xl border border-border/70 bg-card p-8 md:p-12 grid lg:grid-cols-[0.9fr_1.1fr] gap-10">
          <div>
            <h2 className="text-3xl md:text-4xl">International Talent Association (ITA)</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              ITA is an educational services organisation. We've worked with them on more than one system:
              first to bring student payments out of spreadsheets, then to bring student inquiries from every
              channel into one place for the admissions team.
            </p>
          </div>
          <div className="grid gap-4">
            {ita.map((p) => (
              <Link
                key={p.slug}
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className="group rounded-2xl border border-border/60 bg-background/40 p-6 transition-colors hover:border-primary/50"
              >
                <h3 className="text-lg">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.summary}</p>
                {p.results && (
                  <p className="mt-3 text-sm">
                    <span className="font-display text-xl text-primary">{p.results[0].stat}</span>{" "}
                    <span className="text-muted-foreground">{p.results[0].label}</span>
                  </p>
                )}
                <span className="mt-3 inline-flex items-center gap-1 text-sm text-muted-foreground group-hover:text-primary">
                  Read the case study <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <div className="section-light">
      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Results</p>
        <h2 className="text-3xl md:text-4xl mb-10">What changed for their teams</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {withResults.map((p) => (
            <Link
              key={p.slug}
              to="/projects/$slug"
              params={{ slug: p.slug }}
              className="group rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-primary/50"
            >
              <div className="font-display text-3xl text-primary">{p.results![0].stat}</div>
              <div className="mt-2 text-sm text-muted-foreground">{p.results![0].label}</div>
              <div className="mt-5 pt-4 border-t border-border/50 text-xs uppercase tracking-widest text-muted-foreground group-hover:text-primary">
                {p.sector}
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Some client names are withheld under confidentiality agreements.</p>
      </section>
      </div>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-3xl border border-border bg-card p-10 md:p-14 text-center">
          <h2 className="text-3xl md:text-4xl">Is your industry missing?</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            The patterns repeat across industries: information scattered across chats and spreadsheets, and
            people spending their time moving it around. Tell us how your business works.
          </p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)]">
            Get in touch <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
