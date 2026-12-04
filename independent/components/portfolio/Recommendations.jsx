import { Quote } from "lucide-react";
import SectionHead from "@/components/portfolio/SectionHead";
import Reveal from "@/components/portfolio/Reveal";
import RecommendationForm from "@/components/portfolio/RecommendationForm";
import { useLang } from "@/components/portfolio/LanguageProvider";

export default function Recommendations({ items = [], onSubmit }) {
  const { c } = useLang();
  const { recommendations } = c;

  return (
    <section id="recommendations" className="scroll-mt-28 border-t border-border bg-secondary/40 py-24 md:py-32">
      <div className="shell">
        <SectionHead kicker={recommendations.kicker} title={recommendations.title} sub={recommendations.sub} />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {items.length === 0 ? (
              <div className="flex h-full min-h-[240px] flex-col justify-center rounded-sm border border-dashed border-foreground/25 bg-card/50 p-8 md:p-10">
                <Quote className="mb-4 h-6 w-6 text-primary/70" strokeWidth={1.5} />
                <p className="font-display text-lg font-semibold">{recommendations.empty}</p>
                <p className="mt-2.5 max-w-[44ch] text-[14.5px] leading-relaxed text-muted-foreground">
                  {recommendations.emptyNote}
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {items.map((item, i) => (
                  <Reveal key={item.id} delay={(i % 2) * 80} className="surface-card flex flex-col p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-sm border border-primary/25 bg-primary/[0.06] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-primary">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        {recommendations.verified}
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                        {item.relation}
                      </span>
                    </div>
                    <blockquote className="mt-5 text-[15px] leading-relaxed text-foreground/90">
                      <span className="editorial-serif me-1 text-2xl leading-none text-primary">“</span>
                      {item.message}
                      <span className="editorial-serif ms-1 text-2xl leading-none text-primary">”</span>
                    </blockquote>
                    <div className="mt-auto border-t border-border pt-4">
                      <div className="font-display text-sm font-semibold">{item.name}</div>
                      <div className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted-foreground">
                        {[item.job_title, item.company].filter(Boolean).join(" · ")}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <RecommendationForm onSubmit={onSubmit} />
          </div>
        </div>
      </div>
    </section>
  );
}
