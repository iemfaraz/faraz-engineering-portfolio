import Reveal from "@/components/portfolio/Reveal";
import SectionHead from "@/components/portfolio/SectionHead";
import { useLang } from "@/components/portfolio/LanguageProvider";
import { ArrowRight } from "lucide-react";

export default function Profile() {
  const { c } = useLang();
  const { profile } = c;

  return (
    <section id="profile" className="scroll-mt-28 py-24 md:py-32">
      <div className="shell">
        <SectionHead
          kicker={profile.kicker}
          title={profile.title}
          sub={profile.sub}
          aside={
            <ul className="border-t border-border md:sticky md:top-28">
              {profile.registry.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-border py-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-muted-foreground"
                >
                  <span className="mt-0.5 text-[9px] text-primary/80">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          }
        >
          <div className="border-t border-border pt-6 text-[16.5px] leading-relaxed">
            <p className="text-foreground/95">{profile.p1}</p>
            <p className="mt-5 text-muted-foreground">{profile.p2}</p>
          </div>
        </SectionHead>

        <div className="relative mt-14 grid border border-border bg-card shadow-[0_18px_44px_-28px_hsl(var(--foreground)/0.2)] md:mt-16 md:grid-cols-2">
          {[profile.dual.design, profile.dual.site].map((panel, i) => (
            <Reveal
              key={panel.code}
              delay={i * 110}
              className={`group relative p-7 transition-colors duration-300 hover:bg-background/60 md:p-11 ${
                i === 1 ? "border-t border-border md:border-s md:border-t-0" : ""
              }`}
            >
              <span
                className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100 rtl:origin-right"
                aria-hidden="true"
              />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 micro">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary/80" />
                    {panel.label}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold leading-snug md:text-2xl">
                    {panel.title}
                  </h3>
                </div>
                <span className="font-display text-3xl font-bold text-border transition-colors duration-300 group-hover:text-primary/40 md:text-4xl">
                  {panel.code}
                </span>
              </div>

              <p className="mt-5 text-[15.5px] leading-relaxed text-muted-foreground md:text-base">{panel.body}</p>

              <div className="mt-6 flex flex-wrap items-center gap-2 rounded-sm border border-border/70 bg-secondary/40 px-3.5 py-2.5">
                {panel.steps.map((step, index) => (
                  <span
                    key={step}
                    className="flex items-center gap-2 font-mono text-[9.5px] font-medium uppercase tracking-[0.15em] text-foreground/90"
                  >
                    {index > 0 ? <ArrowRight className="h-3 w-3 text-primary rtl:rotate-180" /> : null}
                    <span className="text-primary/80">{String(index + 1).padStart(2, "0")}</span>
                    <span>{step}</span>
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {panel.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}

          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-border bg-background font-mono text-[12px] text-primary shadow-md md:grid"
          >
            ↔
          </span>
        </div>
      </div>
    </section>
  );
}
