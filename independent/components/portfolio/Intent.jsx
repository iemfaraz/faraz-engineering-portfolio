import { Image } from "@/components/ui/image";
import Reveal from "@/components/portfolio/Reveal";
import { useLang } from "@/components/portfolio/LanguageProvider";

export default function Intent() {
  const { c } = useLang();

  return (
    <section className="relative overflow-hidden bg-foreground text-background">
      <div className="pointer-events-none absolute inset-0 bp-grid-fine opacity-[0.08]" aria-hidden="true" />
      <div className="relative grid md:grid-cols-12">
        <div className="relative overflow-hidden md:col-span-5">
          <div className="h-64 md:h-full">
            <Image
              src="https://media.base44.com/images/public/6ae2465345d00d0f0fc3cc4a/b7dc01d69_generated_c759683a.png"
              alt="Macro view of copper busbars and precision connections inside switchgear"
              className="h-full w-full object-cover"
            />
          </div>
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15"
            aria-hidden="true"
          />
          <span className="absolute bottom-4 start-4 rounded-sm border border-white/20 bg-black/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/85 backdrop-blur-sm">
            FIG. 01 — SWITCHGEAR, MACRO
          </span>
        </div>

        <div className="flex items-center md:col-span-7">
          <div className="px-6 py-16 md:px-14 md:py-24 lg:px-20">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.24em] text-background/60">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                {c.intent.kicker}
              </div>
              <blockquote className="mt-8 font-display text-[clamp(1.85rem,4.4vw,3.35rem)] font-semibold leading-[1.12] tracking-[-0.025em]">
                <span className="editorial-serif text-primary">“</span>
                {c.intent.quote}
                <span className="editorial-serif text-primary">”</span>
              </blockquote>
              <p className="mt-8 max-w-[48ch] border-s-2 border-primary/60 ps-4 text-[15.5px] leading-relaxed text-background/70 md:text-base">
                {c.intent.note}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
