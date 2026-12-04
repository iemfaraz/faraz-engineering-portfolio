import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Columns3, LayoutGrid } from "lucide-react";
import SectionHead from "@/components/portfolio/SectionHead";
import ProjectCard from "@/components/portfolio/ProjectCard";
import { useLang } from "@/components/portfolio/LanguageProvider";
import { useMedia } from "@/components/portfolio/MediaProvider";
import { useProjects } from "@/components/portfolio/ProjectsProvider";
import { cn } from "@/lib/utils";

export default function Projects() {
  const { c, lang } = useLang();
  const { projectCovers } = useMedia();
  const { projects } = c;
  const { items } = useProjects();
  const [filter, setFilter] = useState("all");
  const [view, setView] = useState("grid");
  const stripRef = useRef(null);

  const shown = useMemo(
    () => (filter === "all" ? items : items.filter((item) => item.cat === filter)),
    [filter, items],
  );

  const scroll = (direction) => {
    const node = stripRef.current;
    if (!node) return;
    const amount = node.clientWidth * 0.8 * direction;
    node.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section id="projects" className="scroll-mt-28 border-t border-border bg-secondary/40 py-24 md:py-32">
      <div className="shell">
        <SectionHead
          kicker={projects.kicker}
          title={projects.title}
          sub={projects.sub}
          aside={
            <div className="inline-flex items-center gap-2.5 rounded-sm border border-border bg-card px-3.5 py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
              <span className="micro text-foreground">
                {String(shown.length).padStart(2, "0")} {c.ui.shown}
              </span>
            </div>
          }
        />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {projects.filters.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setFilter(option.id)}
                  className={cn(
                    "relative whitespace-nowrap rounded-sm border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors",
                    active
                      ? "border-foreground text-background"
                      : "border-border bg-card/70 text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-sm bg-foreground"
                    />
                  ) : null}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-sm border border-border bg-card p-0.5">
              <button
                type="button"
                onClick={() => setView("grid")}
                aria-label={lang === "ar" ? "عرض الشبكة" : "Grid view"}
                title={lang === "ar" ? "عرض الشبكة" : "Grid view"}
                className={cn(
                  "grid h-8 w-8 place-items-center rounded-sm transition-colors",
                  view === "grid" ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setView("strip")}
                aria-label={lang === "ar" ? "عرض الشريط" : "Carousel view"}
                title={lang === "ar" ? "عرض الشريط" : "Carousel view"}
                className={cn(
                  "grid h-8 w-8 place-items-center rounded-sm transition-colors",
                  view === "strip" ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Columns3 className="h-3.5 w-3.5" />
              </button>
            </div>

            {view === "strip" ? (
              <div className="hidden gap-1.5 md:flex">
                <button
                  type="button"
                  onClick={() => scroll(-1)}
                  aria-label={c.ui.prevProject}
                  className="grid h-9 w-9 place-items-center rounded-sm border border-border bg-card transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
                >
                  <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => scroll(1)}
                  aria-label={c.ui.nextProject}
                  className="grid h-9 w-9 place-items-center rounded-sm border border-border bg-card transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
                >
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </button>
              </div>
            ) : null}
          </div>
        </div>

        {view === "grid" ? (
          <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {shown.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={index}
                  viewLabel={c.ui.viewProject}
                  cover={projectCovers[project.slug]?.url}
                  layoutMode="grid"
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div
            ref={stripRef}
            className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 md:-mx-10 md:px-10"
          >
            {shown.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                viewLabel={c.ui.viewProject}
                cover={projectCovers[project.slug]?.url}
                layoutMode="strip"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
