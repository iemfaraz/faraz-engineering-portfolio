import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLang } from "@/components/portfolio/LanguageProvider";
import CvDownload from "@/components/portfolio/CvDownload";
import ThemeToggle from "@/components/portfolio/ThemeToggle";
import { cn } from "@/lib/utils";

export default function Nav() {
  const { c, lang, setLang } = useLang();
  const [activeId, setActiveId] = useState("top");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const ids = c.nav.map((item) => item.id);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: 0.01 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [c.nav]);

  const navigateTo = (event, id) => {
    setMobileOpen(false);
    if (window.location.hash.startsWith("#/projects/") || window.location.hash === "#/cv/ar") {
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      event.preventDefault();
      if (window.__lenis) {
        window.__lenis.scrollTo(target, { offset: -84 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
      window.history.replaceState(null, "", id === "top" ? "#top" : `#${id}`);
      setActiveId(id);
    }
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-border bg-background/88 shadow-[0_8px_30px_-20px_hsl(var(--foreground)/0.25)] backdrop-blur-xl"
          : "border-border/60 bg-background/75 backdrop-blur-md",
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-3 md:h-[74px]">
        <a
          href="#top"
          onClick={(e) => navigateTo(e, "top")}
          className="group flex items-center gap-2.5"
        >
          <span className="h-2 w-2 rounded-full bg-primary transition-transform duration-300 group-hover:scale-125" aria-hidden="true" />
          <span className="font-display text-[13.5px] font-bold uppercase tracking-[0.16em] md:text-[15px]">
            {c.brand.first}
          </span>
          <span className="font-display text-[13.5px] font-bold uppercase tracking-[0.16em] text-muted-foreground transition-colors group-hover:text-foreground md:text-[15px]">
            {c.brand.last}
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={c.ui.sections}>
          {c.nav.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => navigateTo(e, item.id)}
                className={cn(
                  "relative px-3 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors",
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
                {active ? (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-3 bottom-0.5 h-[2px] bg-primary"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="flex flex-none items-center gap-2">
          <a
            href="#/admin"
            className="hidden h-9 items-center rounded-sm border border-border bg-card/70 px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground sm:inline-flex"
          >
            {lang === "ar" ? "لوحة التحكم" : "Dashboard"}
          </a>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setLang(lang === "ar" ? "en" : "ar")}
            className="inline-flex h-9 items-center rounded-sm border border-border bg-card/70 px-3 font-mono text-[10px] uppercase tracking-[0.16em] transition-all hover:border-foreground hover:bg-foreground hover:text-background"
          >
            {c.ui.langButton}
          </button>
          <CvDownload className="hidden sm:inline-block [&>button]:!h-9 [&>button]:!px-3.5 [&>button]:!py-0 [&>button]:!text-[10px]" />
          <button
            type="button"
            aria-label={mobileOpen ? c.ui.close : c.ui.sections}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border bg-card/70 text-foreground transition-colors hover:bg-secondary lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <div className="shell flex flex-col gap-1 py-4">
              {c.nav.map((item) => {
                const active = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => navigateTo(e, item.id)}
                    className={cn(
                      "flex items-center justify-between rounded-sm px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors",
                      active ? "bg-secondary text-primary" : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
                    )}
                  >
                    <span>{item.label}</span>
                    {active ? <span className="h-1.5 w-1.5 rounded-full bg-primary" /> : null}
                  </a>
                );
              })}
              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-3 sm:hidden">
                <a
                  href="#/admin"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-9 items-center rounded-sm border border-border px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground"
                >
                  {lang === "ar" ? "لوحة التحكم" : "Dashboard"}
                </a>
                <CvDownload className="flex-1 [&>button]:!h-9 [&>button]:!py-0 [&>button]:!text-[10px]" />
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-primary rtl:origin-right"
      />
    </header>
  );
}
