import { Box, ClipboardCheck, FileSpreadsheet, Lightbulb, Network, Zap } from "lucide-react";
import Reveal from "@/components/portfolio/Reveal";
import SectionHead from "@/components/portfolio/SectionHead";
import { useLang } from "@/components/portfolio/LanguageProvider";

const ICONS = {
  LV: Zap,
  LX: Lightbulb,
  "3D": Box,
  EL: Network,
  TO: FileSpreadsheet,
  QA: ClipboardCheck,
};

export default function Expertise() {
  const { c } = useLang();
  const { expertise } = c;

  return (
    <section id="expertise" className="scroll-mt-28 py-24 md:py-32">
      <div className="shell">
        <SectionHead kicker={expertise.kicker} title={expertise.title} sub={expertise.sub} />

        <div className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {expertise.items.map((item, i) => {
            const Icon = ICONS[item.code] || Zap;
            return (
              <Reveal
                key={item.code}
                delay={(i % 3) * 80}
                className="group relative flex flex-col bg-background p-7 transition-colors duration-300 hover:bg-card md:p-9"
              >
                <span
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100 rtl:origin-right"
                  aria-hidden="true"
                />

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-sm border border-border bg-card text-muted-foreground transition-colors duration-300 group-hover:border-primary/40 group-hover:text-primary">
                      <Icon className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                    <span className="font-display text-2xl font-bold text-border transition-colors duration-300 group-hover:text-primary">
                      {item.code}
                    </span>
                  </div>
                  <span className="font-mono text-[9.5px] tracking-[0.18em] text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-7 font-display text-lg font-semibold leading-snug transition-colors group-hover:text-primary md:text-xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{item.body}</p>

                <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tag group-hover:border-foreground/20">
                      {tag}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
