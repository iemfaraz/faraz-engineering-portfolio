import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/lib/router-compat";
import ProjectPlate from "@/components/portfolio/ProjectPlate";
import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1];

export default function ProjectCard({ project, viewLabel, cover, layoutMode = "grid", index = 0 }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.04, ease: EASE }}
      className={cn(
        layoutMode === "strip" ? "w-[82vw] flex-none snap-start sm:w-[330px] lg:w-[320px]" : "w-full",
      )}
    >
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        className="group surface-card flex h-full flex-col overflow-hidden"
      >
        <div
          className={cn(
            "relative overflow-hidden border-b border-border bg-secondary text-foreground/70 transition-colors duration-500 group-hover:text-primary",
            layoutMode === "strip" ? "aspect-[4/5]" : "aspect-[16/11]",
          )}
        >
          {cover ? (
            <>
              <Image
                src={cover}
                alt={project.title}
                fittingType="fill"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10 opacity-75 transition-opacity duration-300 group-hover:opacity-90"
                aria-hidden="true"
              />
            </>
          ) : (
            <ProjectPlate category={project.cat} label={`NO. ${project.no}`} className="h-full w-full p-4" />
          )}

          <span className="absolute end-3.5 top-3.5 rounded-sm border border-border/70 bg-background/90 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-foreground backdrop-blur-sm">
            {project.no}
          </span>

          <span className="absolute bottom-3 start-3.5 rounded-sm bg-background/88 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-foreground backdrop-blur-sm">
            {project.catLabel}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5 md:p-6">
          <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted-foreground">
            <span>{project.office}</span>
            <span>{project.period}</span>
          </div>

          <h3 className="mt-2.5 font-display text-[17px] font-semibold leading-snug transition-colors duration-300 group-hover:text-primary">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-muted-foreground">{project.summary}</p>

          <div className="mt-auto flex items-center justify-between gap-2 border-t border-border/70 pt-4">
            <div className="flex flex-wrap gap-1">
              {project.tags.slice(0, 2).map((tag) => (
                <span key={tag} className="tag !px-2 !py-0.5 !text-[9px]">
                  {tag}
                </span>
              ))}
            </div>
            <span className="inline-flex items-center gap-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-foreground/75 transition-colors duration-300 group-hover:text-primary">
              <span>{viewLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
