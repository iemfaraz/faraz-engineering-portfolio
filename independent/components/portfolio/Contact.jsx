import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/portfolio/Reveal";
import { useLang } from "@/components/portfolio/LanguageProvider";
import CvDownload from "@/components/portfolio/CvDownload";

const PROFILE = "https://www.linkedin.com/in/faraz-nawaz-409294269/";

export default function Contact() {
  const { c } = useLang();
  const { contact } = c;

  const scrollTop = (event) => {
    if (window.__lenis) {
      event.preventDefault();
      window.__lenis.scrollTo(0);
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-28 overflow-hidden bg-foreground text-background">
      <div className="pointer-events-none absolute inset-0 bp-grid-fine opacity-[0.06]" aria-hidden="true" />
      <div className="shell relative py-24 md:py-32">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-background/55">{contact.kicker}</span>
            <span className="h-px flex-1 bg-background/20" />
            <span className="inline-flex items-center gap-2 rounded-sm border border-background/20 bg-background/5 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-background/80">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              {contact.availability}
            </span>
          </div>

          <h2 className="mt-10 max-w-[18ch] font-display text-[clamp(2.2rem,6.4vw,4.6rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em]">
            {contact.title}
          </h2>
          <p className="mt-6 max-w-[54ch] text-[16px] leading-relaxed text-background/65">{contact.sub}</p>
        </Reveal>

        <Reveal delay={110} className="mt-14">
          <a
            href={`mailto:${contact.email}`}
            className="group flex items-center justify-between gap-4 border-y border-background/20 py-7 transition-colors hover:border-primary/60 hover:text-primary"
          >
            <span className="flex items-center gap-4">
              <Mail
                className="h-5 w-5 flex-none text-background/45 transition-colors group-hover:text-primary"
                strokeWidth={1.5}
              />
              <span className="font-display text-[clamp(1.05rem,3.3vw,2.05rem)] font-medium tracking-[-0.02em]">
                {contact.email}
              </span>
            </span>
            <ArrowUpRight className="h-5 w-5 flex-none text-background/45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary rtl:-scale-x-100" />
          </a>
        </Reveal>

        <div className="mt-8 grid gap-px border border-background/15 bg-background/15 sm:grid-cols-3">
          <a
            href="https://wa.me/966551679504"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3.5 bg-foreground px-5 py-6 transition-colors hover:bg-background/[0.06]"
          >
            <Phone
              className="h-4 w-4 flex-none text-background/45 transition-colors group-hover:text-primary"
              strokeWidth={1.5}
            />
            <span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-background/45">
                {c.ui.whatsapp}
              </span>
              <span className="mt-1 block font-mono text-[12.5px] tracking-[0.04em]" dir="ltr">
                {contact.whatsapp}
              </span>
            </span>
          </a>

          <a
            href={`tel:${contact.phone.replace(/\s/g, "")}`}
            className="group flex items-center gap-3.5 bg-foreground px-5 py-6 transition-colors hover:bg-background/[0.06]"
          >
            <Phone
              className="h-4 w-4 flex-none text-background/45 transition-colors group-hover:text-primary"
              strokeWidth={1.5}
            />
            <span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-background/45">
                {c.ui.call}
              </span>
              <span className="mt-1 block font-mono text-[12.5px] tracking-[0.04em]" dir="ltr">
                {contact.phone}
              </span>
            </span>
          </a>

          <div className="flex items-center gap-3.5 bg-foreground px-5 py-6">
            <MapPin className="h-4 w-4 flex-none text-background/45" strokeWidth={1.5} />
            <span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-background/45">
                {contact.location}
              </span>
              <span className="mt-1 block font-mono text-[12.5px] tracking-[0.04em]">{contact.availability}</span>
            </span>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <CvDownload variant="inverse" />
          <a
            href={PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-background/30 px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-all duration-300 hover:-translate-y-0.5 hover:border-background hover:bg-background hover:text-foreground"
          >
            <span>{c.ui.linkedin}</span>
            <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
          </a>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-background/50">{contact.cvNote}</span>
        </div>
      </div>

      <div className="relative border-t border-background/15">
        <div className="shell flex flex-col items-start justify-between gap-3 py-6 sm:flex-row sm:items-center">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-background/50">{c.footer}</span>
          <div className="flex items-center gap-5">
            <a
              href={PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-background/50 transition-colors hover:text-background"
            >
              {c.ui.linkedin}
            </a>
            <a
              href="#top"
              onClick={scrollTop}
              aria-label="Back to top"
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-background/20 text-background/60 transition-colors hover:border-background hover:text-background"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
