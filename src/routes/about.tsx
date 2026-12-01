import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Server, Receipt, Wrench } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About NeoFlow Labs | WhatsApp Automation Company in Sri Lanka" },
      {
        name: "description",
        content:
          "NeoFlow Labs (Private) Limited is a Sri Lankan automation company and official Meta Tech Provider, founded in 2025 by a mechatronics engineer.",
      },
      { property: "og:title", content: "About NeoFlow Labs" },
      {
        property: "og:description",
        content: "Founded in 2025 by a mechatronics engineer to take the admin out of Sri Lankan businesses.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="bg-hero">
        <div className="mx-auto max-w-4xl px-6 pt-20 pb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-primary mb-4">About NeoFlow Labs</p>
          <h1 className="text-4xl md:text-6xl leading-[1.08]">
            We build the systems that take the admin out of running a business.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">
            NeoFlow Labs is a Sri Lankan automation company and an official Meta Tech Provider. We help
            businesses turn the work they do by hand on WhatsApp, Excel and paper into systems that run
            on their own.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="mx-auto max-w-4xl px-6 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Why I started it</p>
        <div className="space-y-5 text-muted-foreground leading-relaxed text-[17px]">
          <p>
            I'm Neo, the founder. My background is in mechatronics engineering, so I've always been the
            person who wants to know how a thing actually works, and how to make it work without someone
            standing over it.
          </p>
          <p>
            When I started looking closely at local businesses, I kept seeing the same thing. The demand
            was there, but the owners and their staff were buried in admin. Orders came in as WhatsApp
            screenshots and were copied into notebooks. The same answers were typed again and again. The
            real numbers lived in someone's head. The software built overseas didn't fit, because here,
            business runs on WhatsApp.
          </p>
          <p>
            So in 2025 I started NeoFlow Labs to build for that reality: automation that lives where your
            customers already are, connected to the systems your team uses every day. We became an
            official Meta Tech Provider so our clients get the proper WhatsApp Business API, not
            workarounds that put their number at risk.
          </p>
          <p className="text-foreground">
            When you work with NeoFlow, you work with me directly, from the first call through to support
            long after go-live.
          </p>
        </div>
      </section>

      {/* HOW WE OPERATE */}
      <section className="mx-auto max-w-7xl px-6 py-16 border-t border-border/40">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">How we operate</p>
        <h2 className="text-3xl md:text-4xl mb-10">A few things we always do</h2>
        <div className="grid md:grid-cols-2 gap-5">
          {[
            {
              icon: <ShieldCheck />,
              title: "Official API only",
              desc: "Everything runs on Meta's official WhatsApp Business Platform. If you already use the WhatsApp Business app, you can keep using it on the same number alongside the automation.",
            },
            {
              icon: <Server />,
              title: "Your setup is yours",
              desc: "Each client runs on their own isolated workflows and database. Your customer data never sits mixed in with another business's.",
            },
            {
              icon: <Receipt />,
              title: "No hidden margins",
              desc: "Meta's messaging charges and AI usage costs are passed on at cost, or billed straight to your own account. You see exactly what you pay for.",
            },
            {
              icon: <Wrench />,
              title: "Software and hardware",
              desc: "Because of the engineering background, we can also build the physical side: sensors, counters and devices that feed the same dashboards.",
            },
          ].map((v) => (
            <div key={v.title} className="rounded-2xl border border-border bg-card p-6 flex gap-4">
              <div className="h-10 w-10 shrink-0 rounded-lg bg-primary/15 text-primary flex items-center justify-center">{v.icon}</div>
              <div>
                <h3 className="text-lg">{v.title}</h3>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COMPANY FACTS */}
      <section className="mx-auto max-w-7xl px-6 py-16 border-t border-border/40">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-6">Company details</p>
        <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 text-sm">
          {[
            { k: "Registered name", v: "NeoFlow Labs (Private) Limited" },
            { k: "Registration no.", v: "PV00347999" },
            { k: "Incorporated", v: "November 2025" },
            { k: "Based in", v: "Gampaha, Sri Lanka" },
          ].map((f) => (
            <div key={f.k} className="rounded-2xl border border-border/60 bg-card p-5">
              <dt className="text-xs uppercase tracking-widest text-muted-foreground">{f.k}</dt>
              <dd className="mt-2 text-foreground">{f.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-3xl border border-border bg-card p-10 md:p-14 text-center">
          <h2 className="text-3xl md:text-4xl">Want to see what we've built?</h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Have a look at recent projects, or send a short brief about your business and we'll reply
            within one working day.
          </p>
          <div className="mt-8 flex justify-center gap-3 flex-wrap">
            <Link to="/projects" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)]">View projects <ArrowRight size={16} /></Link>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-medium hover:border-primary/60">Get in touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
