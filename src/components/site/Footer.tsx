import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Instagram, Music2, Phone } from "lucide-react";
import { Logo } from "./Logo";
export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background mt-24">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2 space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground max-w-sm">
              Smart Systems. Smarter Operations. Digital solutions for Sri Lankan businesses, and an official Meta Tech Provider.
            </p>
            <div className="flex items-center gap-3 text-muted-foreground">
              <a href="https://www.instagram.com/neoflow_labs/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-primary transition-colors"><Instagram size={18} /></a>
              <a href="https://www.tiktok.com/@neoflow.labs" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="hover:text-primary transition-colors"><Music2 size={18} /></a>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-4 font-sans">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-primary">About</Link></li>
              <li><Link to="/services" className="hover:text-primary">Services</Link></li>
              <li><Link to="/projects" className="hover:text-primary">Projects</Link></li>
              <li><Link to="/clients" className="hover:text-primary">Clients</Link></li>
              <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-4 font-sans">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><MapPin size={14} className="text-primary" /> Gampaha, Sri Lanka</li>
              <li className="flex items-center gap-2"><Mail size={14} className="text-primary" /> <a href="mailto:director@neoflowlabs.com" className="hover:text-primary">director@neoflowlabs.com</a></li>
              <li className="flex items-center gap-2"><Phone size={14} className="text-primary" /> <a href="tel:+94717138604" className="hover:text-primary">+94 71 713 8604</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-border/40 pt-6 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} NeoFlow Labs (Private) Limited · Reg. No. PV00347999 · All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-primary">Privacy Policy</Link>
            <Link to="/connect" className="hover:text-primary">Client onboarding</Link>
            <p>Built in Sri Lanka · Engineering for the world.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
