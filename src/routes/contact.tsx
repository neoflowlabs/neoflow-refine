import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Send, Instagram, Music2, MessageCircle, Clock } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact NeoFlow Labs | Gampaha, Sri Lanka" },
      { name: "description", content: "Talk to NeoFlow Labs about custom software, automation or WhatsApp for your business. WhatsApp, call or send a brief. We reply within one working day." },
      { property: "og:title", content: "Contact NeoFlow Labs" },
      { property: "og:description", content: "Tell us how your team works today and where it gets stuck." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sending, setSending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/manpwyng", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        toast.success("We'll get in touch shortly.");
        form.reset();
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <section className="bg-hero">
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-primary mb-4">Contact</p>
          <h1 className="text-4xl md:text-6xl leading-[1.08] max-w-3xl">Tell us about your business</h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl leading-relaxed">
            A few lines on how your team works today and what's slowing them down is plenty to start.
            You'll hear back from Sanula directly, within one working day.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 grid md:grid-cols-[1fr_1.5fr] gap-10">
        <div className="space-y-4">
          <a
            href="https://wa.me/94717138604?text=Hi%20NeoFlow%2C%20I%27d%20like%20to%20talk%20about%20a%20system%20for%20my%20business."
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-2xl border border-primary/50 bg-card p-6 transition-colors hover:border-primary"
          >
            <div className="flex items-center gap-3">
              <MessageCircle className="text-primary" size={18} />
              <span className="font-medium">Quickest: WhatsApp us</span>
            </div>
            <p className="text-sm text-muted-foreground mt-2">+94 71 713 8604. Send a message any time and we'll reply during working hours.</p>
            <span className="mt-4 inline-flex rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground">Open WhatsApp</span>
          </a>
          <div className="rounded-2xl border border-border bg-card p-6 space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Phone className="text-primary mt-0.5" size={16} />
              <a href="tel:+94717138604" className="text-muted-foreground hover:text-primary">+94 71 713 8604</a>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="text-primary mt-0.5" size={16} />
              <a href="mailto:director@neoflowlabs.com" className="text-muted-foreground hover:text-primary">director@neoflowlabs.com</a>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="text-primary mt-0.5" size={16} />
              <span className="text-muted-foreground">Gampaha, Western Province, Sri Lanka. Working with clients island-wide.</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="text-primary mt-0.5" size={16} />
              <span className="text-muted-foreground">Replies within one working day, Monday to Friday.</span>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 text-sm">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Follow our work</p>
            <div className="flex flex-col gap-2">
              <a href="https://www.instagram.com/neoflow_labs/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary">
                <Instagram size={14} /> @neoflow_labs
              </a>
              <a href="https://www.tiktok.com/@neoflow.labs" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary">
                <Music2 size={14} /> @neoflow.labs
              </a>
            </div>
          </div>
          <p className="px-1 text-xs text-muted-foreground">NeoFlow Labs (Private) Limited · Reg. No. PV00347999</p>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="rounded-2xl border border-border bg-card p-8 space-y-5 self-start"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Name" name="name" placeholder="Your name" required />
            <Field label="Email" name="email" type="email" placeholder="you@company.com" required />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Company" name="company" placeholder="Business name" />
            <Field label="Phone / WhatsApp" name="phone" type="tel" placeholder="07X XXX XXXX" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">What are you interested in?</label>
            <select name="project-type" className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-primary">
              <option>WhatsApp Business Platform</option>
              <option>Custom software or portal</option>
              <option>Workflow automation</option>
              <option>Dashboards & AI</option>
              <option>Mobile or field app</option>
              <option>IoT or access system</option>
              <option>Website or booking system</option>
              <option>Not sure yet</option>
            </select>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">How does your team work today?</label>
            <textarea name="message" rows={5} placeholder="What you do, the tools you use now (WhatsApp, Excel, paper...), and what takes up the most time." className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-primary resize-none" />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-glow)] disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <Send size={16} /> {sending ? "Sending..." : "Send message"}
          </button>
        </form>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", placeholder, required }: { label: string; name: string; type?: string; placeholder?: string; required?: boolean }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-primary"
      />
    </div>
  );
}
