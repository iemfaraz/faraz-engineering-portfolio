import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, FileText, X } from "lucide-react";

const isImage = (url) => /\.(jpe?g|png|webp)(\?|#|$)/i.test(url ?? "");

export default function DrawingsGallery({ items, label, openLabel, closeLabel = "Close", isRtl = false }) {
  const [active, setActive] = useState(-1);
  const images = items.filter((item) => isImage(item.url));
  const current = active >= 0 ? images[active] : null;

  const step = useCallback(
    (direction) => setActive((value) => (value < 0 ? value : (value + direction + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (!current) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setActive(-1);
      else if (event.key === "ArrowRight") step(isRtl ? -1 : 1);
      else if (event.key === "ArrowLeft") step(isRtl ? 1 : -1);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [current, step, isRtl]);

  if (items.length === 0) return null;

  return (
    <div className="mt-10">
      <div className="inline-flex items-center gap-2.5 micro">
        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        <span>
          {label} · {String(items.length).padStart(2, "0")}
        </span>
      </div>

      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {items.map((item) => {
          const image = isImage(item.url);
          const body = (
            <>
              <div className="relative aspect-[4/3] overflow-hidden border-b border-border bg-background">
                {image ? (
                  <img
                    src={item.url}
                    alt={item.title || label}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center gap-2 text-foreground/60">
                    <FileText className="h-8 w-8" strokeWidth={1.2} />
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.18em]">PDF</span>
                    <iframe
                      src={`${item.url}#toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                      title={item.title || label}
                      loading="lazy"
                      tabIndex={-1}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full border-0 bg-white"
                    />
                  </div>
                )}
              </div>
              <div className="flex items-start justify-between gap-2 p-3 text-start">
                <span className="min-w-0">
                  <span className="block truncate text-[13px] font-medium leading-snug transition-colors group-hover:text-primary">
                    {item.title || label}
                  </span>
                  {item.note ? (
                    <span className="mt-0.5 block truncate text-[11.5px] text-muted-foreground">{item.note}</span>
                  ) : null}
                </span>
                {image ? null : (
                  <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 flex-none text-muted-foreground rtl:-scale-x-100" />
                )}
              </div>
            </>
          );
          const cardClass = "group block w-full overflow-hidden border border-border bg-card transition-colors hover:border-primary/60";
          return (
            <li key={item.id}>
              {image ? (
                <button
                  type="button"
                  className={cardClass}
                  aria-label={`${openLabel}: ${item.title || label}`}
                  onClick={() => setActive(images.findIndex((entry) => entry.id === item.id))}
                >
                  {body}
                </button>
              ) : (
                <a className={cardClass} href={item.url} target="_blank" rel="noopener noreferrer">
                  {body}
                </a>
              )}
            </li>
          );
        })}
      </ul>

      {current ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title || label}
          data-lenis-prevent
          className="fixed inset-0 z-[100] flex flex-col bg-black/90 p-4 md:p-8"
          onClick={() => setActive(-1)}
        >
          <div className="flex items-center justify-between gap-4 text-white" onClick={(event) => event.stopPropagation()}>
            <div className="min-w-0">
              <div className="truncate font-display text-[15px] font-semibold">{current.title}</div>
              {current.note ? <div className="truncate text-[12.5px] text-white/65">{current.note}</div> : null}
            </div>
            <div className="flex flex-none items-center gap-4">
              <span className="font-mono text-[10px] tracking-[0.14em] text-white/65">
                {active + 1} / {images.length}
              </span>
              <a
                href={current.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/80 hover:text-white"
              >
                {openLabel}
                <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
              </a>
              <button
                type="button"
                autoFocus
                aria-label={closeLabel}
                onClick={() => setActive(-1)}
                className="grid h-9 w-9 place-items-center border border-white/30 text-white hover:bg-white hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative mt-4 flex min-h-0 flex-1 items-center justify-center">
            <img
              src={current.url}
              alt={current.title || label}
              className="max-h-full max-w-full bg-white object-contain"
              onClick={(event) => event.stopPropagation()}
            />
            {images.length > 1 ? (
              <>
                <button
                  type="button"
                  aria-label="Previous drawing"
                  onClick={(event) => {
                    event.stopPropagation();
                    step(-1);
                  }}
                  className="absolute start-0 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center border border-white/30 bg-black/50 text-white hover:bg-white hover:text-black"
                >
                  <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  aria-label="Next drawing"
                  onClick={(event) => {
                    event.stopPropagation();
                    step(1);
                  }}
                  className="absolute end-0 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center border border-white/30 bg-black/50 text-white hover:bg-white hover:text-black"
                >
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </button>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
