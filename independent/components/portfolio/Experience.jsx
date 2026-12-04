import Reveal from "@/components/portfolio/Reveal";
import SectionHead from "@/components/portfolio/SectionHead";
import { useLang } from "@/components/portfolio/LanguageProvider";

export default function Experience() {
  const { c } = useLang();
  const { experience } = c;

  return (
    <section id="experience" className="scroll-mt-28 border-t border-border bg-secondary/40 py-24 md:py-32">
      <div className="shell">
        <SectionHead kicker={experience.kicker} title={experience.title} sub={experience.sub} />

        <div className="mt-14 border-b border-border">
          {experience.jobs.map((job, i) => (
            <Reveal
              key={job.title}
              delay={i * 75}
              className="group relative grid gap-6 border-t border-border py-10 transition-colors hover:bg-card/55 md:grid-cols-12 md:gap-10 md:px-4"
            >
              <div className="md:col-span-3">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[10px] text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground">
                    {job.period}
                  </div>
                </div>
                <div className="mt-3 inline-flex items-center gap-2 rounded-sm border border-primary/25 bg-primary/[0.06] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {job.mode}
                </div>
              </div>

              <div className="md:col-span-9">
                <h3 className="font-display text-lg font-semibold leading-snug transition-colors group-hover:text-primary md:text-[22px]">
                  {job.title}
                </h3>
                <div className="mt-1.5 text-[15px] font-medium text-muted-foreground">{job.company}</div>

                <ul className="mt-5 space-y-2.5">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-[15px] leading-relaxed">
                      <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-primary/60" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-1.5">
                  {job.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {job.project ? (
                  <div className="mt-4 inline-flex items-center gap-2 rounded-sm border border-border bg-background/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                    <span className="text-primary">▸</span>
                    <span>{job.project}</span>
                  </div>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
