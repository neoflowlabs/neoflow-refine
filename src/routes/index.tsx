import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  MessageCircle,
  LayoutDashboard,
  Bot,
  Cpu,
  GraduationCap,
  ShieldCheck,
  Check,
  CheckCheck,
} from "lucide-react";
import founderPhoto from "@/assets/founder-sanula.webp";

// One place to change the WhatsApp number used by the buttons on this page.
const WHATSAPP_NUMBER = "94717138604";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi NeoFlow, I'd like to automate part of my business on WhatsApp."
)}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "WhatsApp Automation & Business Systems in Sri Lanka | NeoFlow Labs" },
      {
        name: "description",
        content:
          "NeoFlow Labs connects WhatsApp, your spreadsheets and daily admin into one system that replies to customers, takes orders and reports to you. Official Meta Tech Provider in Sri Lanka.",
      },
      { property: "og:title", content: "WhatsApp Automation & Business Systems in Sri Lanka | NeoFlow Labs" },
      {
        property: "og:description",
        content: "Official Meta Tech Provider building WhatsApp automation and business systems for Sri Lankan companies.",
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
            <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3 py-1 text-xs text-muted-foreground">
              <ShieldCheck size={14} className="text-primary" /> Official Meta Tech Provider · Sri Lanka
            </div>
            <h1 className="mt-6 text-4xl md:text-6xl leading-[1.08]">
              Your business already runs on WhatsApp. We make it{" "}
              <span className="font-display-italic text-gradient-accent">run itself.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
              We connect WhatsApp, your spreadsheets and your daily admin into one system. It replies to
              customers, takes orders and bookings, follows up on leads, and sends you the numbers at the
              end of the day. Your team stops copy-pasting and gets back to real work.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle size={16} /> Chat with us on WhatsApp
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
                "Official WhatsApp Business API, not unofficial tools",
                "Keep using the WhatsApp Business app on the same number",
                "Every client on their own isolated setup",
                "Meta's message charges passed on at cost, no markup",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <Check size={16} className="mt-0.5 shrink-0 text-primary" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <ChatMockup />
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid md:grid-cols-[0.9fr_1.1fr] gap-12 items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Sound familiar?</p>
            <h2 className="text-3xl md:text-4xl">Most of the work happens in WhatsApp chats and notebooks</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Sri Lankan businesses run on WhatsApp, Excel, paper and phone calls. Foreign software rarely
              fits how you actually work, so the busywork lands on your staff. That's the gap we fill.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              "Staff typing the same price list and reply many times a day",
              "Orders arriving as screenshots and voice notes, then copied into a book",
              "Leads that go cold because nobody replied after hours",
              "An Excel sheet that's never quite up to date, so you can't trust the numbers",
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
            <h2 className="text-3xl md:text-4xl max-w-2xl">Three things, done properly</h2>
          </div>
          <Link to="/services" className="text-sm text-muted-foreground hover:text-primary inline-flex items-center gap-2">
            Full service details <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              icon: <MessageCircle />,
              title: "WhatsApp automation",
              desc: "Order-to-delivery flows, bookings and reminders, lead capture and follow-ups, payment links, all running on the official API.",
            },
            {
              icon: <LayoutDashboard />,
              title: "Business systems",
              desc: "Dashboards, CRMs, POS and management portals built around how your business actually runs, connected to the WhatsApp side.",
            },
            {
              icon: <Bot />,
              title: "AI assistants",
              desc: "Assistants that answer common questions, qualify leads and summarise the day for you, with a human always able to step in.",
            },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl border border-border/60 bg-card p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary mb-5">{c.icon}</div>
              <h3 className="text-xl mb-2">{c.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <span>We also build:</span>
          <span className="inline-flex items-center gap-2"><Cpu size={15} className="text-primary" /> IoT and hardware systems</span>
          <span className="inline-flex items-center gap-2"><GraduationCap size={15} className="text-primary" /> EduTech platforms</span>
        </p>
      </section>

      {/* RESULTS */}
      <section className="mx-auto max-w-7xl px-6 py-20 border-t border-border/40">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Recent results</p>
            <h2 className="text-3xl md:text-4xl max-w-2xl">What changed for our clients</h2>
          </div>
          <Link to="/projects" className="text-sm text-muted-foreground hover:text-primary inline-flex items-center gap-2">
            All projects <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-5">
          {[
            {
              sector: "Garment manufacturing",
              title: "Inquiry-to-quote on WhatsApp",
              before: "Quotes were passed through WhatsApp groups and priced by hand, taking three to six hours.",
              stat: "Under 60 sec",
              statLabel: "quote turnaround for standard orders",
            },
            {
              sector: "Education",
              title: "Student payment management",
              before: "Payment schedules, dues and receipts were tracked in spreadsheets with manual follow-ups.",
              stat: "~80%",
              statLabel: "less time spent on reconciliation",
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
              before: "Vehicle and visitor entry was logged in paper books at several gates.",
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
        <h2 className="text-3xl md:text-4xl mb-10">From first call to go-live</h2>
        <ol className="grid md:grid-cols-4 gap-5">
          {[
            { t: "Discovery call", d: "We look at how your business runs today and where the time goes." },
            { t: "Written proposal", d: "A fixed scope, timeline and price, in writing, before any work starts." },
            { t: "Build and test", d: "We build on your real data, test it with your team and adjust." },
            { t: "Go-live and support", d: "We launch, train your staff and stay on monthly support to keep it running." },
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
              "I'm a mechatronics engineer. I started NeoFlow Labs after seeing how many good businesses here
              were held back by admin, not by demand. When you work with us, you deal with me directly, from
              the first call to long after go-live."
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
              <h2 className="text-3xl md:text-4xl">Tell us where the time goes.</h2>
              <p className="mt-4 text-muted-foreground max-w-md">
                Send a message describing your business and the task that eats the most hours. We'll tell
                you honestly whether automation will help.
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

/** A simple illustration of an automated WhatsApp order flow. Labelled as an example. */
function ChatMockup() {
  const msgs: { from: "customer" | "bot"; text: string; time: string }[] = [
    { from: "customer", text: "Hi, do you have the 5kg pack in stock?", time: "9:41" },
    { from: "bot", text: "Yes! 5kg pack is Rs. 2,450. How many would you like?", time: "9:41" },
    { from: "customer", text: "3 please, deliver to Gampaha", time: "9:42" },
    { from: "bot", text: "Order #1042 confirmed: 3 × 5kg, Rs. 7,350. We'll message you when it's out for delivery.", time: "9:42" },
  ];
  return (
    <div className="mx-auto w-full max-w-sm">
      <div className="rounded-[2rem] border border-border/70 bg-card/80 p-3 shadow-[var(--shadow-card)]">
        <div className="flex items-center gap-3 rounded-t-[1.4rem] bg-[#075E54] px-4 py-3 text-white">
          <div className="h-8 w-8 rounded-full bg-white/20" />
          <div>
            <div className="text-sm font-medium">Your Business</div>
            <div className="text-[11px] opacity-80">online</div>
          </div>
        </div>
        <div className="space-y-2 rounded-b-[1.4rem] bg-[#0B141A] px-3 py-4">
          {msgs.map((m, i) => (
            <div key={i} className={`flex ${m.from === "customer" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[80%] rounded-lg px-3 py-2 text-[13px] leading-snug text-white ${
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
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Example of an automated order flow. Nobody on the team typed these replies.
      </p>
    </div>
  );
}
