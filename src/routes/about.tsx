import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Server, Receipt, Wrench, Users, LifeBuoy } from "lucide-react";
import founderPhoto from "@/assets/founder-sanula.webp";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About NeoFlow Labs | Digital Solutions Company in Sri Lanka" },
      {
        name: "description",
        content:
          "NeoFlow Labs (Private) Limited is a Sri Lankan digital solutions company and official Meta Tech Provider, founded in 2025 by a mechatronics engineer.",
      },
      { property: "og:title", content: "About NeoFlow Labs" },
      {
        property: "og:description",
        content: "Founded in 2025 by a mechatronics engineer to build digital tools around the people who run Sri Lankan businesses.",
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
            We build digital tools around the people who run your business.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">
            NeoFlow Labs is a Sri Lankan digital solutions company. We design custom software,
            automation, dashboards and IoT systems that fit how your team already works. As an official
            Meta Tech Provider, we also specialise in bringing WhatsApp into those systems.
          </p>
        </div>
      </section>

      {/* STORY */}
      <div className="section-light">
      <section className="mx-auto max-w-5xl px-6 py-16 grid md:grid-cols-[260px_1fr] gap-10 md:gap-14 items-start">
        <figure className="md:sticky md:top-24">
          <img
            src={founderPhoto}
            alt="Sanula Amarasinghe, Founder and CEO of NeoFlow Labs"
            width={640}
            height={800}
            className="w-48 md:w-full rounded-2xl border border-border/60 object-cover"
          />
          <figcaption className="mt-3 text-sm">
            <span className="text-foreground">Sanula Amarasinghe</span>
            <span className="block text-muted-foreground">Founder &amp; CEO</span>
          </figcaption>
        </figure>
        <div>
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Why I started it</p>
        <div className="space-y-5 text-muted-foreground leading-relaxed text-[17px]">
          <p>
            I'm Sanula, the founder. I'm a mechatronics engineer, and before NeoFlow I worked at MAS
            Holdings, one of Sri Lanka's largest manufacturing groups. Seeing operations at that scale
            showed me how much time even well-run businesses lose to manual processes.
          </p>
          <p>
            When I started looking closely at local businesses, I kept seeing the same thing. The people
            were good at their jobs, but they were spending their days working around their tools:
            copying orders from WhatsApp into notebooks, typing the same answers again and again, and
            chasing numbers across spreadsheets. Software built overseas rarely fit, because it wasn't
            designed around how teams here actually work.
          </p>
          <p>
            So in 2025 I started NeoFlow Labs to build tools around people: systems that fit the way a
            team already works, connect what they already use, and give them more time for the work that
            needs a person. Because so much of business here runs on WhatsApp, we also became an official
            Meta Tech Provider, so our clients get the proper WhatsApp Business API, not workarounds that
            put their number at risk.
          </p>
          <p className="text-foreground">
            When you work with NeoFlow, you work with me directly, from the first call through to support
            long after go-live.
          </p>
        </div>
        </div>
      </section>
      </div>

      {/* HOW WE OPERATE */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">How we operate</p>
        <h2 className="text-3xl md:text-4xl mb-10">A few things we always do</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              icon: <Users />,
              title: "Built with your team",
              desc: "We design around how your people actually work, test with them as we build, and train them properly, so the system makes their day easier rather than adding to it.",
            },
            {
              icon: <ShieldCheck />,
              title: "WhatsApp done properly",
              desc: "As an official Meta Tech Provider, we build on Meta's official WhatsApp Business Platform. If you already use the WhatsApp Business app, you can keep using it on the same number.",
            },
            {
              icon: <Server />,
              title: "Your setup is yours",
              desc: "Each client runs on their own isolated workflows and database. Your data never sits mixed in with another business's.",
            },
            {
              icon: <Receipt />,
              title: "No hidden margins",
              desc: "Meta's messaging charges and AI usage costs are passed on at cost, or billed straight to your own account. You see exactly what you pay for.",
            },
            {
              icon: <Wrench />,
              title: "Software and hardware",
              desc: "Because of the engineering background, we also build the physical side: sensors, counters, gate and access systems that feed the same dashboards.",
            },
            {
              icon: <LifeBuoy />,
              title: "We stay after go-live",
              desc: "We maintain the systems we build, support your team when they need help, and keep improving things as your business grows.",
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
      <div className="section-light">
      <section className="mx-auto max-w-7xl px-6 py-16">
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
      </div>

      <section className="mx-auto max-w-7xl px-6 py-20">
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
