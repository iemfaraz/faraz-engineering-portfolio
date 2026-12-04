import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { Image } from "@/components/ui/image";
import FilmOverlay from "@/components/portfolio/FilmOverlay";
import { useLang } from "@/components/portfolio/LanguageProvider";
import { useMedia } from "@/components/portfolio/MediaProvider";
import CvDownload from "@/components/portfolio/CvDownload";

const WHATSAPP = "https://wa.me/966551679504";
const EASE = [0.16, 1, 0.3, 1];

export default function Hero() {
  const { c, isRtl } = useLang();
  const { introVideo, profilePhoto } = useMedia();
  const [film, setFilm] = useState(false);

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-6 md:pt-36 md:pb-10">
      <div className="pointer-events-none absolute inset-0 bp-grid opacity-[0.65]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 end-[-8%] h-[420px] w-[420px] rounded-full bg-primary/[0.08] blur-[110px]"
        aria-hidden="true"
      />

      <div className="shell relative">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="flex items-center gap-4"
        >
          <span className="inline-flex items-center gap-2 micro text-foreground/80">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-65" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            {c.hero.eyebrow}
          </span>
          <span className="h-px flex-1 bg-border" />
          <span className="micro hidden sm:block">24.7136° N · 46.6753° E</span>
        </motion.div>

        <div className="mt-10 grid items-start gap-12 md:mt-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.06, ease: EASE }}
              className="display text-[clamp(3.15rem,10vw,7.25rem)]"
            >
              <span className="block">{c.brand.first}</span>
              <span
                className={isRtl ? "block text-muted-foreground" : "block text-transparent"}
                style={isRtl ? undefined : { WebkitTextStroke: "1.5px hsl(var(--foreground))" }}
              >
                {c.brand.last}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
              className="editorial-serif mt-5 text-[clamp(1.35rem,2.4vw,1.85rem)] leading-snug text-foreground/90"
            >
              {c.hero.role}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
              className="mt-5 flex flex-wrap items-center gap-2"
            >
              {c.hero.stack.map((word) => (
                <span
                  key={word}
                  className="rounded-sm border border-border bg-card/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/85"
                >
                  {word}
                </span>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.26, ease: EASE }}
              className="mt-7 max-w-[54ch] text-[16.5px] leading-relaxed text-muted-foreground md:text-[17.5px]"
            >
              {c.hero.lead}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a href={`mailto:${c.contact.email}`} className="btn-solid group">
                <span>{c.ui.email}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
              </a>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-line">
                {c.ui.whatsapp}
              </a>
              <CvDownload variant="line" />
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
              className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-border/70 pt-6"
            >
              {c.hero.badges.map((badge) => (
                <li
                  key={badge}
                  className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {badge}
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.18, ease: EASE }}
            className="md:col-span-5"
          >
            <figure className="group relative border border-border bg-card shadow-[0_24px_50px_-28px_hsl(var(--foreground)/0.28)]">
              <span className="pointer-events-none absolute -start-1.5 -top-1.5 z-10 h-3 w-3 border-s-2 border-t-2 border-primary" aria-hidden="true" />
              <span className="pointer-events-none absolute -end-1.5 -top-1.5 z-10 h-3 w-3 border-e-2 border-t-2 border-primary" aria-hidden="true" />
              <span className="pointer-events-none absolute -bottom-1.5 -start-1.5 z-10 h-3 w-3 border-b-2 border-s-2 border-primary" aria-hidden="true" />
              <span className="pointer-events-none absolute -bottom-1.5 -end-1.5 z-10 h-3 w-3 border-b-2 border-e-2 border-primary" aria-hidden="true" />

              <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
                <Image
                  src={profilePhoto?.url || "/assets/photo.jpg"}
                  alt="Faraz Nawaz"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                  aria-hidden="true"
                />
                {introVideo ? (
                  <button
                    type="button"
                    onClick={() => setFilm(true)}
                    className="group/play absolute bottom-4 start-4 flex items-center gap-3 rounded-sm border border-white/25 bg-background/92 px-4 py-2.5 text-start shadow-lg backdrop-blur-md transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-primary transition-colors group-hover/play:bg-primary-foreground/20 group-hover/play:text-primary-foreground">
                      <Play className="h-3 w-3 fill-current" strokeWidth={2} />
                    </span>
                    <span className="font-mono text-[9.5px] font-medium uppercase leading-tight tracking-[0.16em]">
                      {c.ui.playFilm}
                    </span>
                  </button>
                ) : null}
              </div>

              <figcaption className="grid grid-cols-3 divide-x divide-border border-t border-border bg-card rtl:divide-x-reverse">
                {c.hero.photoMeta.map(([label, value]) => (
                  <div key={label} className="px-3.5 py-3">
                    <div className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-muted-foreground">
                      {label}
                    </div>
                    <div className="mt-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.06em]">
                      {value}
                    </div>
                  </div>
                ))}
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>

      {introVideo ? (
        <FilmOverlay
          open={film}
          onClose={() => setFilm(false)}
          src={introVideo.url}
          title={c.hero.filmTitle}
          closeLabel={c.ui.close}
        />
      ) : null}
    </section>
  );
}
