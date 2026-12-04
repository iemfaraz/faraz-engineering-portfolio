import { cn } from "@/lib/utils";
import Reveal from "@/components/portfolio/Reveal";

export default function SectionHead({ kicker, title, sub, aside, children, className = "" }) {
  return (
    <div className={cn("grid gap-8 border-t border-border pt-9 md:grid-cols-12 md:gap-12", className)}>
      <Reveal className="md:col-span-4">
        <div className="inline-flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
          <span className="micro">{kicker}</span>
        </div>
        {aside ? <div className="mt-6">{aside}</div> : null}
      </Reveal>
      <Reveal className="md:col-span-8" delay={80}>
        <h2 className="display text-[clamp(1.95rem,4.3vw,3.35rem)] text-balance">{title}</h2>
        {sub ? (
          <p className="mt-4 max-w-[56ch] text-[16.5px] leading-relaxed text-muted-foreground md:text-[17.5px]">
            {sub}
          </p>
        ) : null}
        {children ? <div className="mt-7 max-w-[66ch]">{children}</div> : null}
      </Reveal>
    </div>
  );
}
