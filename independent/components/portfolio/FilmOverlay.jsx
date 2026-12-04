import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export default function FilmOverlay({ open, onClose, src, title, closeLabel }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      window.__lenis?.stop?.();
    } else if (!open && d.open) {
      d.close();
      window.__lenis?.start?.();
    }
    return () => {
      window.__lenis?.start?.();
    };
  }, [open]);

  const handleBackdropClick = (event) => {
    if (event.target === ref.current) {
      onClose?.();
    }
  };

  return (
    <dialog
      ref={ref}
      onCancel={onClose}
      onClick={handleBackdropClick}
      className="m-auto w-[94vw] max-w-5xl rounded-sm border border-border bg-card p-0 text-foreground shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 md:px-6">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.06em] md:text-base">{title}</h2>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-sm border border-border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
          onClick={onClose}
        >
          <X className="h-3.5 w-3.5" />
          <span>{closeLabel || "Close"}</span>
        </button>
      </div>
      <div className="bg-black p-2 md:p-3">
        {open ? <video src={src} controls autoPlay playsInline className="max-h-[76vh] w-full rounded-sm" /> : null}
      </div>
    </dialog>
  );
}
