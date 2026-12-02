import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  MessageCircle,
  LayoutDashboard,
  Workflow,
  BarChart3,
  Smartphone,
  Cpu,
  Globe,
  ShieldCheck,
  Check,
  Plus,
} from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services: Custom Software, Automation & WhatsApp | NeoFlow Labs" },
      {
        name: "description",
        content:
          "Custom software, workflow automation, dashboards, field apps, IoT and the WhatsApp Business Platform. NeoFlow Labs is an official Meta Tech Provider in Sri Lanka.",
      },
      { property: "og:title", content: "Services | NeoFlow Labs" },
      { property: "og:description", content: "Digital solutions built around how your team works, with WhatsApp as our specialty." },
    ],
  }),
  component: ServicesPage,
});

const SERVICES = [
  {
    icon: <LayoutDashboard />,
    title: "Custom software & portals",
    desc: "When nothing off the shelf fits, we build it around you: operations systems, CRMs and customer portals that match how your business already runs.",
    examples: ["Operations and order management", "Customer and partner portals", "CRM and sales pipelines"],
    caseStudy: { slug: "tour-operations-platform", label: "Tour operations platform" },
  },
  {
    icon: <Workflow />,
    title: "Workflow automation",
    desc: "We connect the tools you already use so information moves on its own, and your team stops copying it between systems.",
    examples: ["Approvals and notifications", "Data sync between systems", "Scheduled reports and reminders"],
    caseStudy: { slug: "ita-payment-management", label: "ITA payment management" },
  },
  {
    icon: <BarChart3 />,
    title: "Data & AI dashboards",
    desc: "Live numbers from across the business in one place, plus AI assistants that summarise, answer and flag what needs attention.",
    examples: ["KPI and revenue dashboards", "Overdue and exception alerts", "AI assistants for staff and customers"],
    caseStudy: { slug: "garment-order-management", label: "Garment inquiry-to-quote" },
  },
  {
    icon: <Smartphone />,
    title: "Mobile & field apps",
    desc: "Apps for people who aren't at a desk, replacing paper forms, photos in group chats and end-of-day phone calls.",
    examples: ["Field reporting and checklists", "Delivery and job tracking", "Stock and site inspections"],
  },
  {
    icon: <Cpu />,
    title: "IoT & access systems",
    desc: "Our engineering background means we build the physical side too: sensors, counters, gate passes and access control feeding the same dashboards.",
    examples: ["Digital gate passes", "Production counters", "Sensor monitoring"],
    caseStudy: { slug: "digital-gate-pass-system", label: "Digital gate pass system" },
  },
  {
    icon: <Globe />,
    title: "Websites & booking systems",
    desc: "Websites that do real work for the business, with online bookings, quotes and an owner dashboard behind them.",
    examples: ["Booking and appointment engines", "Quote request flows", "Owner dashboards"],
    caseStudy: { slug: "automated-booking-website", label: "Booking website with dashboard" },
  },
];

const FAQ = [
  {
    q: "Do we have to stop using the WhatsApp Business app?",
    a: "No. We set up WhatsApp so you can keep using the WhatsApp Business app on the same number while the automation runs alongside it. Your staff can still reply from their phones.",
  },
  {
    q: "Who pays for WhatsApp messages?",
    a: "Meta charges for some types of WhatsApp messages. We pass those charges on at cost with no markup, or have them billed straight to your own account. The same goes for AI usage costs.",
  },
  {
    q: "How long does a project take?",
    a: "Automation projects that connect your existing tools can often go live in days or weeks. Larger custom systems are delivered in phases, so you see and use working parts early rather than waiting months for everything.",
  },
  {
    q: "How does payment work?",
    a: "After we agree the written scope, projects are paid 50% at the start and 50% on delivery. Ongoing support and improvements are covered by a monthly plan after go-live.",
  },
  {
    q: "Who owns the system and the data?",
    a: "Custom systems are built for you and are yours. Each client runs on their own isolated workflows and database, so your data is never mixed with another business's.",
  },
  {
    q: "Do you work with businesses outside Gampaha?",
    a: "Yes. We're based in Gampaha and work with clients across Sri Lanka. Most of the work happens remotely, and we visit when it helps to see how your team works.",
  },
];

function ServicesPage() {
  return (
    <>
      <section className="bg-hero">
        <div className="mx-auto max-w-7xl px-6 pt-20 pb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-primary mb-4">Services</p>
          <h1 className="text-4xl md:text-6xl leading-[1.08] max-w-4xl">
            Digital solutions built around how your business works
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">
            From a single automated workflow to a full operations platform, everything we build is designed
            with the people who will use it. WhatsApp is our specialty, and we're an official Meta Tech
            Provider.
          </p>
        </div>
      </section>

      {/* WHATSAPP SPECIALTY */}
      <section className="mx-auto max-w-7xl px-6 pt-16">
        <div className="rounded-3xl border border-primary/40 bg-card p-8 md:p-12 grid lg:grid-cols-[1.1fr_0.9fr] gap-10">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><MessageCircle /></div>
              <span className="inline-flex items-center gap-1 rounded-full border border-primary/40 px-3 py-1 text-xs text-primary">
                <ShieldCheck size={13} /> Official Meta Tech Provider
              </span>
            </div>
            <h2 className="mt-5 text-3xl md:text-4xl">WhatsApp Business Platform</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Most of your customers already talk to you on WhatsApp. We connect it properly to the rest of
              your business, using Meta's official API, so messages turn into orders, bookings and leads
              your team can act on. As a verified Meta Tech Provider, we onboard your number directly. No
              unofficial tools, and no risk of your number being banned for using them.
            </p>
            <Link
              to="/projects/$slug"
              params={{ slug: "garment-order-management" }}
              className="mt-6 inline-flex items-center gap-2 text-sm text-primary hover:underline"
            >
              See it in a real project: quotes in under 60 seconds <ArrowRight size={14} />
            </Link>
          </div>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-1 gap-3 self-center">
            {[
              "Order, quote and booking flows",
              "Lead capture, routing and follow-ups",
              "Reminders, updates and payment links",
              "AI assistants that hand over to your staff",
              "Keep using the WhatsApp Business app on the same number",
              "Messaging charges passed on at cost",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/40 px-4 py-3 text-sm">
                <Check size={16} className="mt-0.5 shrink-0 text-primary" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s) => (
            <div key={s.title} className="rounded-2xl border border-border/70 bg-card p-7 flex flex-col">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary mb-5">{s.icon}</div>
              <h3 className="text-xl">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              <ul className="mt-5 space-y-2 text-sm flex-1">
                {s.examples.map((e) => (
                  <li key={e} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" /> {e}
                  </li>
                ))}
              </ul>
              {s.caseStudy && (
                <Link
                  to="/projects/$slug"
                  params={{ slug: s.caseStudy.slug }}
                  className="mt-6 pt-4 border-t border-border/50 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                >
                  Example: {s.caseStudy.label} <ArrowRight size={14} />
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* TWO APPROACHES */}
      <div className="section-light">
      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Two ways we deliver</p>
        <h2 className="text-3xl md:text-4xl max-w-3xl">We pick the approach that fits the problem, not the other way round</h2>
        <div className="mt-10 grid md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-border/70 bg-card p-8">
            <h3 className="text-2xl">Automation-first</h3>
            <p className="mt-1 text-sm text-primary">Faster to deploy · Lower cost · Easy to extend</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We connect the tools you already have and automate the steps between them, without rebuilding
              from scratch. Ideal for approvals, notifications, data sync and reporting.
            </p>
          </div>
          <div className="rounded-2xl border border-border/70 bg-card p-8">
            <h3 className="text-2xl">Custom development</h3>
            <p className="mt-1 text-sm text-primary">Fully bespoke · Yours to own · Built to scale</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              When no existing tool fits, we design and build a system around your operation: web
              platforms, mobile apps, portals, APIs and IoT, made for production use from day one.
            </p>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="mr-1">Tools we build with:</span>
          {["n8n", "Next.js", "React", "Supabase", "WhatsApp Cloud API", "Meta Graph API", "ESP32"].map((t) => (
            <span key={t} className="rounded-full border border-border bg-background px-3 py-1">{t}</span>
          ))}
        </div>
      </section>
      </div>

      {/* PROCESS */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">How a project runs</p>
        <h2 className="text-3xl md:text-4xl mb-10">Four steps, with your team involved in each</h2>
        <ol className="grid md:grid-cols-4 gap-5">
          {[
            { t: "Discover", d: "We map how work actually moves today, find where time is lost, and agree what to tackle first." },
            { t: "Design", d: "We document exactly what will be built and walk you through it until you're confident." },
            { t: "Build & deploy", d: "Built in focused phases. Each one is tested and signed off by your team before the next." },
            { t: "Support & grow", d: "We maintain the system, help your team when needed, and extend it as you grow." },
          ].map((s, i) => (
            <li key={s.t} className="rounded-2xl border border-border/60 bg-card p-6">
              <div className="font-display text-3xl text-primary">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="mt-3 text-lg">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <div className="section-light">
      <section className="mx-auto max-w-4xl px-6 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Questions we're often asked</p>
        <h2 className="text-3xl md:text-4xl mb-8">FAQ</h2>
        <div className="divide-y divide-border/60 rounded-2xl border border-border/70 bg-card">
          {FAQ.map((f) => (
            <details key={f.q} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px]">
                {f.q}
                <Plus size={18} className="shrink-0 text-primary transition-transform group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-muted-foreground leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      </div>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-3xl border border-border bg-card p-10 md:p-14 text-center">
          <h2 className="text-3xl md:text-4xl">Not sure which of these you need?</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Most projects start with a conversation about how your team works today. We'll suggest the
            simplest thing that would make a real difference.
          </p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)]">
            Book a discovery call <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
