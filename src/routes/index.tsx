import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowDown,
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
import { FEATURED } from "@/lib/projects";
import { CLIENT_LOGOS } from "@/lib/clients";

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
        <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-24 md:pt-28 md:pb-32 grid lg:grid-cols-[1.2fr_0.8fr] gap-14 items-center">
          <div>
            <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-border/70 bg-card/60 px-3 py-1 text-xs text-muted-foreground">
              <span>Digital solutions · Sri Lanka</span>
              <span className="text-border">|</span>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck size={14} className="text-primary" /> Official Meta Tech Provider
              </span>
            </div>
            <h1 className="mt-7 text-[2.6rem] md:text-7xl leading-[1.02]">
              Systems built around your team, so they can do their{" "}
              <span className="font-display-italic text-gradient-accent">best work.</span>
            </h1>
            <p className="mt-7 max-w-lg text-lg md:text-xl text-muted-foreground leading-relaxed">
              Custom software, automation and dashboards for Sri Lankan businesses, with WhatsApp as our
              specialty.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle size={16} /> Talk to us on WhatsApp
              </a>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-sm font-medium hover:border-primary/60"
              >
                See what we've built <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <HeroVisual />
        </div>
      </section>

      <ClientStrip />

      {/* THE PROBLEM */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-4">Sound familiar?</p>
        <h2 className="text-4xl md:text-6xl leading-[1.05] max-w-4xl">
          Your team is capable. Their tools are holding them back.
        </h2>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            "Copying the same details between WhatsApp, Excel and a notebook",
            "Managers phoning around to find out what's happening",
            "Customer messages slipping through on busy days",
            "Reports that take days, so decisions wait",
          ].map((p) => (
            <div key={p} className="rounded-2xl border border-border/60 bg-card p-6 text-[15px] leading-relaxed">
              {p}
            </div>
          ))}
        </div>
      </section>

      {/* WHAT WE BUILD */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32 border-t border-border/40">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary mb-4">What we build</p>
            <h2 className="text-4xl md:text-6xl leading-[1.05] max-w-3xl">Digital solutions, with WhatsApp as our specialty</h2>
          </div>
          <Link to="/services" className="text-sm text-muted-foreground hover:text-primary inline-flex items-center gap-2">
            All services <ArrowRight size={14} />
          </Link>
        </div>

        <div className="rounded-3xl border border-primary/40 bg-card p-8 md:p-10 mb-5">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><MessageCircle /></div>
            <span className="inline-flex items-center gap-1 rounded-full border border-primary/40 px-3 py-1 text-xs text-primary">
              <ShieldCheck size={13} /> Official Meta Tech Provider
            </span>
          </div>
          <h3 className="text-2xl md:text-3xl">WhatsApp Business Platform</h3>
          <p className="mt-3 text-muted-foreground leading-relaxed max-w-2xl text-[17px]">
            Orders, bookings, leads and reminders on WhatsApp, connected to your systems on Meta's official
            API. Keep using the WhatsApp Business app on the same number.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: <LayoutDashboard />, title: "Custom software & portals", desc: "ERP, CRM and portals built around how you run." },
            { icon: <Workflow />, title: "Workflow automation", desc: "Your tools connected. No more copy-paste." },
            { icon: <BarChart3 />, title: "Data & AI dashboards", desc: "Live numbers from across the business." },
            { icon: <Smartphone />, title: "Mobile & field apps", desc: "For teams on the move, instead of paper." },
            { icon: <Cpu />, title: "IoT & access systems", desc: "Sensors, counters and gate passes, on the same dashboards." },
            { icon: <Check />, title: "Long-term support", desc: "Training, maintenance and steady improvement." },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl border border-border/60 bg-card p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary mb-5">{c.icon}</div>
              <h3 className="text-xl mb-2">{c.title}</h3>
              <p className="text-[15px] text-muted-foreground leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* RESULTS */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32 border-t border-border/40">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary mb-4">Recent results</p>
            <h2 className="text-4xl md:text-6xl leading-[1.05] max-w-3xl">What changed for our clients' teams</h2>
          </div>
          <Link to="/projects" className="text-sm text-muted-foreground hover:text-primary inline-flex items-center gap-2">
            All projects <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {FEATURED.filter((p) => p.results).slice(0, 4).map((p) => (
            <Link
              key={p.slug}
              to="/projects/$slug"
              params={{ slug: p.slug }}
              className="group rounded-2xl border border-border/60 bg-card p-8 flex flex-col transition-colors hover:border-primary/50"
            >
              <p className="text-xs uppercase tracking-widest text-primary">{p.sector}</p>
              <div className="mt-5 font-display text-5xl text-primary">{p.results![0].stat}</div>
              <div className="mt-2 text-muted-foreground">{p.results![0].label}</div>
              <div className="mt-8 pt-5 border-t border-border/50 flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-lg">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.client}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm text-muted-foreground group-hover:text-primary shrink-0">
                  Case study <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-5 text-xs text-muted-foreground">Some client names are withheld under confidentiality agreements.</p>
      </section>

      {/* HOW WE WORK */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32 border-t border-border/40">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-4">How we work</p>
        <h2 className="text-4xl md:text-6xl leading-[1.05] max-w-3xl mb-14">Built with your team, not just for them</h2>
        <ol className="grid md:grid-cols-4 gap-5">
          {[
            { t: "Discover", d: "We map how work really moves today." },
            { t: "Design", d: "Fixed scope, timeline and price, in writing." },
            { t: "Build and test", d: "In phases, tested with your team." },
            { t: "Train and support", d: "We launch, train your staff and stay on." },
          ].map((s, i) => (
            <li key={s.t} className="rounded-2xl border border-border/60 bg-card p-7">
              <div className="font-display text-4xl text-primary">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="mt-4 text-xl">{s.t}</h3>
              <p className="mt-2 text-[15px] text-muted-foreground leading-relaxed">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* FOUNDER NOTE */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32 border-t border-border/40">
        <div className="grid md:grid-cols-[240px_1fr] gap-10 md:gap-16 items-center max-w-5xl">
          <img
            src={founderPhoto}
            alt="Sanula Amarasinghe, Founder and CEO of NeoFlow Labs"
            width={640}
            height={800}
            loading="lazy"
            className="w-40 md:w-full rounded-2xl border border-border/60 object-cover"
          />
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary mb-4">A note from the founder</p>
            <blockquote className="text-2xl md:text-3xl leading-snug font-display">
              "We build systems around people, not the other way round. When you work with us, you deal with
              me directly, from the first call to long after go-live."
            </blockquote>
            <p className="mt-6 text-sm text-muted-foreground">
              Sanula Amarasinghe, Founder &amp; CEO ·{" "}
              <Link to="/about" className="underline hover:text-primary">Read our story</Link>
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-28">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-10 md:p-16 bg-hero">
          <div className="absolute inset-0 grid-dot opacity-40" />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl leading-[1.05]">Tell us what's slowing your team down.</h2>
              <p className="mt-4 text-muted-foreground max-w-md text-lg">We'll tell you honestly what would help.</p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)]"
              >
                <MessageCircle size={16} /> WhatsApp us
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-7 py-3.5 text-sm font-medium hover:border-primary/60"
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

/** "Trusted by" logo strip. Hidden until at least one client has agreed to be listed. */
function ClientStrip() {
  if (CLIENT_LOGOS.length === 0) return null;
  return (
    <section className="border-y border-border/40">
      <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground shrink-0">Trusted by</p>
        <ul className="flex flex-wrap items-center gap-x-12 gap-y-6">
          {CLIENT_LOGOS.map((c) => (
            <li key={c.name}>
              {c.url ? (
                <a href={c.url} target="_blank" rel="noopener noreferrer" title={c.name}>
                  <img src={c.logo} alt={c.name} className="h-9 w-auto opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" />
                </a>
              ) : (
                <img src={c.logo} alt={c.name} title={c.name} className="h-9 w-auto opacity-70 grayscale" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * Animated hero: a customer orders on WhatsApp, the order lands in the team's dashboard,
 * and a staff member picks it up. Loops continuously. Shows the finished state, without
 * motion, for visitors who prefer reduced motion.
 */
const STEPS = [0, 700, 1700, 2600, 3700, 5600]; // empty → message → typing → reply → order in dashboard → assigned
const LOOP_MS = 9500;
const FINAL = STEPS.length - 1;

function useHeroStep() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(FINAL);
      return;
    }
    let timers: ReturnType<typeof setTimeout>[] = [];
    const run = () => {
      timers.forEach(clearTimeout);
      timers = STEPS.map((at, i) => setTimeout(() => setStep(i), at));
      timers.push(setTimeout(run, LOOP_MS));
    };
    run();
    return () => timers.forEach(clearTimeout);
  }, []);
  return step;
}

function HeroVisual() {
  const step = useHeroStep();
  const enter = "animate-in fade-in slide-in-from-bottom-2 duration-500";

  const rows = [
    ...(step >= 4
      ? [
          {
            id: "#1042",
            who: step >= 5 ? "Packing · Nimal" : "New · WhatsApp",
            state: step >= 5 ? "Assigned" : "Assign",
            hot: step === 4,
            fresh: true,
          },
        ]
      : []),
    { id: "#1041", who: "Packing · Kasun", state: "In progress", hot: false, fresh: false },
    { id: "#1039", who: "Out for delivery", state: "Ruwan", hot: false, fresh: false },
    { id: "#1038", who: "Delivered", state: "Done", hot: false, fresh: false },
  ].slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-sm" role="img" aria-label="Example: a WhatsApp order arriving in a team dashboard and being picked up by a staff member">
      {/* WhatsApp chat */}
      <div className="rounded-2xl border border-border/70 bg-card/90 p-2 shadow-[var(--shadow-card)]">
        <div className="flex items-center gap-2 rounded-t-xl bg-[#075E54] px-3 py-2 text-white">
          <div className="h-6 w-6 rounded-full bg-white/20" />
          <div className="text-xs font-medium">Your Business</div>
          <div className="ml-auto text-[10px] opacity-70">WhatsApp</div>
        </div>
        <div className="space-y-2 rounded-b-xl bg-[#0B141A] px-3 py-3 min-h-[152px]">
          {step >= 1 && (
            <div className={`flex justify-end ${enter}`}>
              <div className="max-w-[85%] rounded-lg bg-[#005C4B] px-3 py-2 text-[12px] leading-snug text-white">
                Hi, can I order 3 of the 5kg packs to Gampaha?
                <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-white/60">
                  9:41 <CheckCheck size={12} className="text-sky-400" />
                </div>
              </div>
            </div>
          )}
          {step === 2 && (
            <div className={`flex justify-start ${enter}`}>
              <div className="rounded-lg bg-[#202C33] px-3 py-2.5 flex gap-1">
                {[0, 150, 300].map((d) => (
                  <span key={d} className="h-1.5 w-1.5 rounded-full bg-white/60 animate-bounce" style={{ animationDelay: `${d}ms` }} />
                ))}
              </div>
            </div>
          )}
          {step >= 3 && (
            <div className={`flex justify-start ${enter}`}>
              <div className="max-w-[85%] rounded-lg bg-[#202C33] px-3 py-2 text-[12px] leading-snug text-white">
                Sure! That's Rs. 7,350. Order #1042 is with our team now. We'll update you when it's packed.
                <div className="mt-1 text-right text-[10px] text-white/60">9:41</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Connector */}
      <div className="my-3 flex h-6 items-center justify-center">
        {step >= 4 && (
          <span className={`inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-background/80 px-3 py-1 text-[11px] text-primary ${enter}`}>
            <ArrowDown size={12} /> Added to the team's orders
          </span>
        )}
      </div>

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
              className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs transition-colors duration-500 ${
                r.hot ? "border-primary/60 bg-primary/10" : "border-border/60 bg-background/40"
              } ${r.fresh && step === 4 ? enter : ""}`}
            >
              <span className="font-medium w-12">{r.id}</span>
              <span className="text-muted-foreground flex-1 text-center">{r.who}</span>
              <span className={`w-20 text-right ${r.hot ? "text-primary" : r.fresh ? "text-foreground" : "text-muted-foreground"}`}>
                {r.state}
              </span>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Example: the order goes straight to the team, ready for someone to pick up.
      </p>
    </div>
  );
}
