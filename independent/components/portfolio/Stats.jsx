import { useLang } from "@/components/portfolio/LanguageProvider";
import Reveal from "@/components/portfolio/Reveal";

export default function Stats() {
  const { c } = useLang();

  return (
    <section className="mt-14 border-y border-border bg-card/50 md:mt-20">
      <div className="shell grid grid-cols-2 gap-px bg-border md:grid-cols-5">
        {c.stats.map((stat, i) => (
          <Reveal
            key={stat.label}
            delay={i * 55}
            className={`group relative bg-background px-5 py-7 transition-colors duration-300 hover:bg-card md:px-6 md:py-9 ${
              i === 4 ? "col-span-2 md:col-span-1" : ""
            }`}
          >
            <span
              className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right"
              aria-hidden="true"
            />
            <div className="display text-[clamp(1.2rem,2.4vw,1.75rem)] transition-colors duration-300 group-hover:text-primary">
              {stat.value}
            </div>
            <div className="mt-2.5 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.16em] text-muted-foreground">
              {stat.label}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
