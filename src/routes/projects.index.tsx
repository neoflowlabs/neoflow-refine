import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Play } from "lucide-react";
import { FEATURED, OTHER } from "@/lib/projects";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects & Case Studies | NeoFlow Labs" },
      {
        name: "description",
        content:
          "Case studies from NeoFlow Labs: WhatsApp-connected quoting, payment management, tour operations, digital gate passes and more, built for Sri Lankan businesses.",
      },
      { property: "og:title", content: "Projects & Case Studies | NeoFlow Labs" },
      { property: "og:description", content: "Real systems built around real teams in Sri Lanka, with the results they achieved." },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <>
      <section className="bg-hero">
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-primary mb-4">Projects</p>
          <h1 className="text-4xl md:text-6xl leading-[1.08] max-w-3xl">Work we've delivered, and what it changed</h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Every system here was designed around the people who use it each day. Where a client has asked
            to stay confidential, we describe them by industry instead of by name.
          </p>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-6">Case studies</p>
        <div className="space-y-5">
          {FEATURED.map((p) => (
            <Link
              key={p.slug}
              to="/projects/$slug"
              params={{ slug: p.slug }}
              className={`group grid gap-8 rounded-2xl border border-border/70 bg-card p-7 md:p-9 transition-colors hover:border-primary/50 ${p.results || p.screens ? "lg:grid-cols-[1.3fr_1fr]" : ""}`}
            >
              <div>
                <p className="text-xs uppercase tracking-widest text-primary">{p.sector}</p>
                <h2 className="mt-2 text-2xl md:text-3xl">{p.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{p.client}</p>
                <p className="mt-4 text-muted-foreground leading-relaxed max-w-3xl">{p.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.chips.map((c) => (
                    <span key={c} className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground">{c}</span>
                  ))}
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm text-foreground group-hover:text-primary">
                  Read the case study <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
              {!p.results && p.screens?.[0] && (
                <div className="overflow-hidden rounded-xl border border-border/60 self-center">
                  <img src={p.screens[0].src} alt={p.screens[0].alt} loading="lazy" className="block w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]" />
                </div>
              )}
              {p.results && (
                <div className="grid sm:grid-cols-3 lg:grid-cols-1 gap-3 self-center">
                  {p.results.map((r) => (
                    <div key={r.label} className="rounded-xl border border-border/60 bg-background/50 p-4">
                      <div className="font-display text-xl md:text-2xl text-primary">{r.stat}</div>
                      <div className="mt-1 text-xs md:text-sm text-muted-foreground leading-snug">{r.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* OTHER BUILDS */}
      <section className="mx-auto max-w-7xl px-6 py-16 border-t border-border/40">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">More systems we've built</p>
        <h2 className="text-3xl md:text-4xl mb-10">Booking, POS and learning systems</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {OTHER.map((p) => (
            <Link
              key={p.slug}
              to="/projects/$slug"
              params={{ slug: p.slug }}
              className="group overflow-hidden rounded-2xl border border-border/70 bg-card transition-colors hover:border-primary/50 flex flex-col"
            >
              {p.poster ? (
                <div className="relative aspect-[16/10] overflow-hidden bg-background">
                  <img
                    src={p.poster}
                    alt={`Screen from the ${p.title.toLowerCase()}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-background/85 px-3 py-1 text-xs backdrop-blur">
                    <Play size={12} className="text-primary" /> Watch walkthrough
                  </span>
                </div>
              ) : null}
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs uppercase tracking-widest text-primary">{p.sector}</p>
                <h3 className="mt-2 text-lg">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{p.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="rounded-3xl border border-border bg-card p-10 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl">Have something similar in mind?</h2>
            <p className="mt-2 text-muted-foreground">Tell us how your team works today and where it gets stuck.</p>
          </div>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)] shrink-0">
            Start a conversation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
