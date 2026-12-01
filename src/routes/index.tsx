import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  MessageCircle,
  LayoutDashboard,
  Workflow,
  BarChart3,
  Smartphone,
  Cpu,
  ShieldCheck,
  Check,
  CheckCheck,
} from "lucide-react";
import founderPhoto from "@/assets/founder-sanula.webp";

// One place to change the WhatsApp number used by the buttons on this page.
const WHATSAPP_NUMBER = "94717138604";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi NeoFlow, I'd like to talk about a system for my business."
)}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Digital Solutions & WhatsApp Automation in Sri Lanka | NeoFlow Labs" },
      {
        name: "description",
        content:
          "NeoFlow Labs builds custom software, automation, dashboards and IoT systems around the way your team works. Official Meta Tech Provider for the WhatsApp Business Platform in Sri Lanka.",
      },
      { property: "og:title", content: "Digital Solutions & WhatsApp Automation in Sri Lanka | NeoFlow Labs" },
      {
        property: "og:description",
        content: "Custom software, automation and IoT built around your people. Official Meta Tech Provider in Sri Lanka.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero">
        <div className="absolute inset-0 grid-dot opacity-40 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-20 md:pt-24 md:pb-24 grid md:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
          <div>
            <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-border/70 bg-card/60 px-3 py-1 text-xs text-muted-foreground">
              <span>Digital solutions · Sri Lanka</span>
              <span className="text-border">|</span>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck size={14} className="text-primary" /> Official Meta Tech Provider
              </span>
            </div>
            <h1 className="mt-6 text-4xl md:text-6xl leading-[1.08]">
              Systems built around your team, so they can do their{" "}
              <span className="font-display-italic text-gradient-accent">best work.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
              NeoFlow Labs designs and builds custom software, automation, dashboards and IoT systems for
              Sri Lankan businesses. We fit the tools to how your people already work, handle the
              repetitive steps for them, and give everyone the information they need to make good
              decisions. As an official Meta Tech Provider, we also specialise in bringing WhatsApp into
              those systems.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle size={16} /> Talk to us on WhatsApp
              </a>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium hover:border-primary/60"
              >
                See what we've built <ArrowRight size={16} />
              </Link>
            </div>

            <ul className="mt-10 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2 max-w-xl">
              {[
                "Designed around how your team actually works",
                "Official WhatsApp Business Platform partner",
                "Software and hardware under one roof",
                "Support that stays long after go-live",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <Check size={16} className="mt-0.5 shrink-0 text-primary" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <HeroVisual />
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-12 items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Sound familiar?</p>
            <h2 className="text-3xl md:text-4xl">Your team is capable. Their tools are holding them back.</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              In most businesses we visit, good people spend a large part of their day working around
              their tools: WhatsApp chats, spreadsheets, paper books and phone calls that don't talk to
              each other. Software built overseas rarely fits how teams here work. We build tools that do.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              "Staff copying the same details between WhatsApp, Excel and a notebook",
              "Managers who can't see what's happening without phoning around",
              "Customer messages that slip through after hours or on busy days",
              "Reports that take days to put together, so decisions wait",
            ].map((p) => (
              <div key={p} className="rounded-2xl border border-border/60 bg-card p-5 text-sm leading-relaxed">
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE BUILD */}
      <section className="mx-auto max-w-7xl px-6 py-20 border-t border-border/40">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">What we build</p>
            <h2 className="text-3xl md:text-4xl max-w-2xl">Digital solutions, with WhatsApp as our specialty</h2>
          </div>
          <Link to="/services" className="text-sm text-muted-foreground hover:text-primary inline-flex items-center gap-2">
            Full service details <ArrowRight size={14} />
          </Link>
        </div>

        {/* Featured specialty */}
        <div className="rounded-2xl border border-primary/40 bg-card p-7 md:p-9 mb-5 grid md:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><MessageCircle /></div>
              <span className="inline-flex items-center gap-1 rounded-full border border-primary/40 px-3 py-1 text-xs text-primary">
                <ShieldCheck size={13} /> Official Meta Tech Provider
              </span>
            </div>
            <h3 className="text-2xl mb-2">WhatsApp Business Platform</h3>
            <p className="text-muted-foreground leading-relaxed max-w-2xl">
              Your customers are already on WhatsApp. We connect it properly to your systems: order and
              booking flows, lead follow-ups, reminders, payment links and AI assistants that hand over to
              your staff when a person is needed. Built on Meta's official API, and you can keep using the
              WhatsApp Business app on the same number.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              icon: <LayoutDashboard />,
              title: "Custom software & portals",
              desc: "ERP, CRM, customer portals and management systems built around how your business runs.",
            },
            {
              icon: <Workflow />,
              title: "Workflow automation",
              desc: "Approvals, notifications and data moving between the tools you already use, without the copy-paste.",
            },
            {
              icon: <BarChart3 />,
              title: "Data & AI dashboards",
              desc: "Live numbers from across the business, so managers and owners see what's happening as it happens.",
            },
            {
              icon: <Smartphone />,
              title: "Mobile & field apps",
              desc: "Apps for teams on the move, replacing paper forms and end-of-day phone calls.",
            },
            {
              icon: <Cpu />,
              title: "IoT & access systems",
              desc: "Sensors, counters, gate passes and access control that feed straight into your dashboards.",
            },
            {
              icon: <Check />,
              title: "Long-term support",
              desc: "We train your team, maintain the system and keep improving it as your business grows.",
            },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl border border-border/60 bg-card p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary mb-5">{c.icon}</div>
              <h3 className="text-xl mb-2">{c.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* RESULTS */}
      <section className="mx-auto max-w-7xl px-6 py-20 border-t border-border/40">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Recent results</p>
            <h2 className="text-3xl md:text-4xl max-w-2xl">What changed for our clients' teams</h2>
          </div>
          <Link to="/projects" className="text-sm text-muted-foreground hover:text-primary inline-flex items-center gap-2">
            All projects <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {[
            {
              sector: "Garment manufacturing",
              title: "Inquiry-to-quote platform with WhatsApp",
              before: "Quotes were passed through WhatsApp groups and priced by hand, taking three to six hours.",
              stat: "Under 60 sec",
              statLabel: "quote turnaround for standard orders",
            },
            {
              sector: "Education",
              title: "Student payment management",
              before: "The finance team tracked schedules, dues and receipts in spreadsheets with manual follow-ups.",
              stat: "~12 hrs/week",
              statLabel: "given back to the finance team",
            },
            {
              sector: "Tourism",
              title: "Itinerary and tour operations platform",
              before: "Every itinerary was built and formatted by hand, then sent over WhatsApp and email.",
              stat: "~70%",
              statLabel: "less time producing itineraries",
            },
            {
              sector: "Manufacturing",
              title: "Digital gate pass system",
              before: "Security staff logged vehicles and visitors in paper books at several gates.",
              stat: "~65%",
              statLabel: "faster entry processing",
            },
          ].map((r) => (
            <div key={r.title} className="rounded-2xl border border-border/60 bg-card p-7 flex flex-col">
              <p className="text-xs uppercase tracking-widest text-primary">{r.sector}</p>
              <h3 className="mt-2 text-xl">{r.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                <span className="text-foreground">Before:</span> {r.before}
              </p>
              <div className="mt-6 pt-5 border-t border-border/50">
                <div className="font-display text-3xl text-primary">{r.stat}</div>
                <div className="text-sm text-muted-foreground mt-1">{r.statLabel}</div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Client names are withheld under confidentiality agreements.</p>
      </section>

      {/* HOW WE WORK */}
      <section className="mx-auto max-w-7xl px-6 py-20 border-t border-border/40">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">How we work</p>
        <h2 className="text-3xl md:text-4xl mb-10">Built with your team, not just for them</h2>
        <ol className="grid md:grid-cols-4 gap-5">
          {[
            { t: "Discover", d: "We sit with the people doing the work and map how it really moves today." },
            { t: "Design", d: "A written scope, timeline and price, walked through with you before anything is built." },
            { t: "Build and test", d: "We build in phases and test each one with your team, adjusting as we go." },
            { t: "Train and support", d: "We train your staff, launch, and stay on to support and improve the system." },
          ].map((s, i) => (
            <li key={s.t} className="rounded-2xl border border-border/60 bg-card p-6">
              <div className="font-display text-3xl text-primary">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="mt-3 text-lg">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* FOUNDER NOTE */}
      <section className="mx-auto max-w-7xl px-6 py-20 border-t border-border/40">
        <div className="grid md:grid-cols-[220px_1fr] gap-8 md:gap-12 items-center max-w-5xl">
          <img
            src={founderPhoto}
            alt="Sanula Amarasinghe, Founder and CEO of NeoFlow Labs"
            width={640}
            height={800}
            loading="lazy"
            className="w-40 md:w-full rounded-2xl border border-border/60 object-cover"
          />
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">A note from the founder</p>
            <blockquote className="text-xl md:text-2xl leading-relaxed font-display">
              "I'm a mechatronics engineer. I started NeoFlow Labs because I kept meeting capable teams held
              back by tools that didn't fit the way they work. We build systems around people, not the other
              way round. When you work with us, you deal with me directly, from the first call to long after
              go-live."
            </blockquote>
            <p className="mt-5 text-sm text-muted-foreground">
              Sanula Amarasinghe, Founder &amp; CEO ·{" "}
              <Link to="/about" className="underline hover:text-primary">Read our story</Link>
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-10 md:p-14 bg-hero">
          <div className="absolute inset-0 grid-dot opacity-40" />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl">Tell us what's slowing your team down.</h2>
              <p className="mt-4 text-muted-foreground max-w-md">
                Send a short message about your business and the part of the day that's hardest to manage.
                We'll tell you honestly what would help.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)]"
              >
                <MessageCircle size={16} /> WhatsApp us
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-medium hover:border-primary/60"
              >
                Send a brief <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/**
 * Illustration: a customer's WhatsApp order arriving in the team's dashboard.
 * Shows the "tools around people" idea: the system collects the order, the team handles it.
 */
function HeroVisual() {
  const msgs: { from: "customer" | "bot"; text: string; time: string }[] = [
    { from: "customer", text: "Hi, can I order 3 of the 5kg packs to Gampaha?", time: "9:41" },
    { from: "bot", text: "Sure! That's Rs. 7,350. Order #1042 is with our team now. We'll update you when it's packed.", time: "9:41" },
  ];
  const rows = [
    { id: "#1042", who: "New · WhatsApp", state: "Assign", hot: true },
    { id: "#1041", who: "Packing · Nimal", state: "In progress", hot: false },
    { id: "#1039", who: "Out for delivery", state: "Ruwan", hot: false },
  ];
  return (
    <div className="mx-auto w-full max-w-sm">
      <div className="relative">
        {/* Team dashboard */}
        <div className="rounded-2xl border border-border/70 bg-card/90 p-4 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium">Orders · Team view</div>
            <div className="text-[11px] text-muted-foreground">Today</div>
          </div>
          <div className="mt-3 space-y-2">
            {rows.map((r) => (
              <div
                key={r.id}
                className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs ${
                  r.hot ? "border-primary/50 bg-primary/10" : "border-border/60 bg-background/40"
                }`}
              >
                <span className="font-medium">{r.id}</span>
                <span className="text-muted-foreground">{r.who}</span>
                <span className={r.hot ? "text-primary" : "text-muted-foreground"}>{r.state}</span>
              </div>
            ))}
          </div>
        </div>

        {/* WhatsApp chat */}
        <div className="mt-4 ml-8 rounded-2xl border border-border/70 bg-card/90 p-2 shadow-[var(--shadow-card)]">
          <div className="flex items-center gap-2 rounded-t-xl bg-[#075E54] px-3 py-2 text-white">
            <div className="h-6 w-6 rounded-full bg-white/20" />
            <div className="text-xs font-medium">Your Business</div>
          </div>
          <div className="space-y-2 rounded-b-xl bg-[#0B141A] px-3 py-3">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === "customer" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-lg px-3 py-2 text-[12px] leading-snug text-white ${
                    m.from === "customer" ? "bg-[#005C4B]" : "bg-[#202C33]"
                  }`}
                >
                  {m.text}
                  <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-white/60">
                    {m.time} {m.from === "customer" && <CheckCheck size={12} className="text-sky-400" />}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Example: a WhatsApp order lands straight in the team's dashboard, ready for someone to pick up.
      </p>
    </div>
  );
}
