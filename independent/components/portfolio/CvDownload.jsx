import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Download, FileText } from "lucide-react";
import { useLang } from "./LanguageProvider";
import { useMedia } from "./MediaProvider";
import { DEFAULT_CV_URL } from "@/hooks/use-cv-url";
import { cn } from "@/lib/utils";

export default function CvDownload({ variant = "solid", className = "" }) {
  const { c } = useLang();
  const { cv, cvAr } = useMedia();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const hasArabic = Boolean(cvAr?.content || cvAr?.url);
  const arabicHref =
    cvAr?.url ||
    (typeof window !== "undefined" && window.location.hostname.endsWith("github.io")
      ? "#/cv/ar"
      : "#/cv/ar");

  const buttonClass =
    variant === "line"
      ? "btn-line"
      : variant === "inverse"
        ? "inline-flex items-center justify-center gap-2 rounded-sm bg-background px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground"
        : "btn-solid";

  return (
    <div ref={wrapRef} className={cn("relative inline-block", className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((prev) => !prev)}
        className={cn(buttonClass, "w-full justify-center")}
      >
        <Download className="h-3.5 w-3.5" />
        <span>{c.ui.cv}</span>
        <ChevronDown className={cn("h-3 w-3 transition-transform duration-200", open && "rotate-180")} />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute end-0 top-full z-[70] mt-2 min-w-56 overflow-hidden rounded-sm border border-border bg-card p-1.5 text-foreground shadow-xl"
          >
            <a
              role="menuitem"
              className="flex items-center gap-2.5 rounded-sm px-3 py-2.5 text-[13.5px] font-medium transition-colors hover:bg-secondary hover:text-primary"
              href={cv?.url || DEFAULT_CV_URL}
              download
              onClick={() => setOpen(false)}
            >
              <FileText className="h-3.5 w-3.5 text-primary" />
              <span>{c.ui.cvEnglish}</span>
            </a>
            {hasArabic ? (
              <a
                role="menuitem"
                className="flex items-center gap-2.5 rounded-sm px-3 py-2.5 text-[13.5px] font-medium transition-colors hover:bg-secondary hover:text-primary"
                href={arabicHref}
                onClick={() => setOpen(false)}
              >
                <FileText className="h-3.5 w-3.5 text-primary" />
                <span>{c.ui.cvArabic}</span>
              </a>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
