import { useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowUp, FileText } from "lucide-react";
import { toast } from "sonner";
import { portfolioApi as base44 } from "@/lib/portfolio-api";
import { useMedia } from "@/components/portfolio/MediaProvider";
import { useProjects } from "@/components/portfolio/ProjectsProvider";

const isImage = (url) => /\.(jpe?g|png|webp)(\?|#|$)/i.test(url ?? "");
const stripExtension = (name) => name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();

export default function ProjectDrawingsManager() {
  const { items } = useProjects();
  const { projectDrawings = [], refreshMedia } = useMedia();
  const inputRef = useRef(null);
  const [slug, setSlug] = useState("");
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  const selected = slug || items[0]?.slug || "";
  const byProject = useMemo(() => {
    const map = {};
    for (const drawing of projectDrawings) (map[drawing.slug] ||= []).push(drawing);
    return map;
  }, [projectDrawings]);
  const project = items.find((item) => item.slug === selected);
  const current = byProject[selected] ?? [];

  async function handleSubmit(event) {
    event.preventDefault();
    const files = Array.from(inputRef.current?.files ?? []);
    if (!selected || files.length === 0) {
      toast.error("Choose a project and at least one drawing file.");
      return;
    }
    if (files.length === 1 && !title.trim()) {
      toast.error("Add a title for the drawing.");
      return;
    }
    setBusy(true);
    try {
      // Stage every file first, then create all records in the same tick so they save as one GitHub commit.
      const uploaded = await Promise.all(files.map((file) => base44.integrations.Core.UploadPublicFile({ file })));
      const start = current.reduce((max, item) => Math.max(max, (item.order ?? 0) + 1), 0);
      await Promise.all(
        uploaded.map(({ file_url }, index) =>
          base44.entities.MediaItem.create({
            kind: "project_drawing",
            slug: selected,
            title: files.length === 1 ? title.trim() : stripExtension(files[index].name) || `Drawing ${index + 1}`,
            note: note.trim(),
            url: file_url,
            order: start + index,
          }),
        ),
      );
      await refreshMedia();
      setTitle("");
      setNote("");
      if (inputRef.current) inputRef.current.value = "";
      toast.success(files.length === 1 ? "Drawing added to the project" : `${files.length} drawings added to the project`);
    } catch (error) {
      toast.error(error?.message ?? "That upload did not go through.");
    } finally {
      setBusy(false);
    }
  }

  async function handleRemove(item) {
    if (!window.confirm(`Remove “${item.title}” from this project?`)) return;
    setBusy(true);
    try {
      await base44.entities.MediaItem.delete(item.id);
      await refreshMedia();
      toast.success("Drawing removed");
    } catch (error) {
      toast.error(error?.message ?? "That did not go through.");
    } finally {
      setBusy(false);
    }
  }

  async function handleMove(index, direction) {
    const other = current[index + direction];
    const item = current[index];
    if (!other) return;
    setBusy(true);
    try {
      // Give both rows distinct, swapped positions in one save.
      const a = item.order ?? index;
      const b = other.order ?? index + direction;
      const [first, second] = a === b ? [index, index + direction] : [a, b];
      await Promise.all([
        base44.entities.MediaItem.update(item.id, { order: second }),
        base44.entities.MediaItem.update(other.id, { order: first }),
      ]);
      await refreshMedia();
    } catch (error) {
      toast.error(error?.message ?? "That did not go through.");
    } finally {
      setBusy(false);
    }
  }

  const field =
    "w-full border border-input bg-background px-3 py-2.5 text-sm outline-none transition-colors focus:border-foreground";

  return (
    <div className="max-w-4xl">
      <h1 className="display text-[clamp(1.9rem,4vw,2.8rem)]">Drawings for each project</h1>
      <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-muted-foreground">
        Pick a project and upload its drawings (PDF, JPG, PNG or WebP). They appear on that project's page, under its
        tags — images open in a viewer and PDFs open in a new tab.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-4 border border-border bg-card p-5 md:grid-cols-2">
        <label className="block md:col-span-2">
          <span className="micro">Project</span>
          <select value={selected} onChange={(event) => setSlug(event.target.value)} className={`mt-2 ${field}`}>
            {items.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.no} — {item.title}
                {byProject[item.slug]?.length ? ` (${byProject[item.slug].length})` : ""}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="micro">Title (optional for several files)</span>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={90}
            placeholder="Ground floor power layout"
            className={`mt-2 ${field}`}
          />
        </label>
        <label className="block">
          <span className="micro">Note (optional)</span>
          <input
            value={note}
            onChange={(event) => setNote(event.target.value)}
            maxLength={140}
            placeholder="Issued for construction · SBC"
            className={`mt-2 ${field}`}
          />
        </label>
        <label className="block md:col-span-2">
          <span className="micro">Files</span>
          <input
            ref={inputRef}
            type="file"
            multiple
            accept=".pdf,image/jpeg,image/png,image/webp"
            className="mt-2 block w-full font-mono text-[11px] file:me-3 file:border-0 file:bg-foreground file:px-3 file:py-2 file:font-mono file:text-[10px] file:uppercase file:tracking-[0.14em] file:text-background"
          />
          <span className="mt-2 block text-[12px] text-muted-foreground">
            You can select several files at once; each uses its file name as the title. Up to 25 MB per file.
          </span>
        </label>
        <div className="md:col-span-2">
          <button type="submit" disabled={busy || !selected} className="btn-solid disabled:opacity-60">
            {busy ? "Saving…" : "Add to project"}
          </button>
        </div>
      </form>

      <p className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground">
        Uploaded files are stored publicly — anyone with the link can open them. Removing a drawing here takes it off the
        project page; the unused file can then be deleted from the Project files tab.
      </p>

      <div className="mt-10 border border-border bg-card">
        <div className="border-b border-border px-5 py-3">
          <span className="micro">
            {project ? `${project.title} · ${current.length}` : "No project selected"}
          </span>
        </div>
        {current.length === 0 ? (
          <p className="px-5 py-6 text-sm text-muted-foreground">No drawings on this project yet.</p>
        ) : (
          <ul>
            {current.map((item, index) => (
              <li key={item.id} className="flex items-center gap-4 border-b border-border px-5 py-4 last:border-b-0">
                <div className="grid h-14 w-20 flex-none place-items-center overflow-hidden border border-border bg-background">
                  {isImage(item.url) ? (
                    <img src={item.url} alt="" loading="lazy" className="h-full w-full object-contain" />
                  ) : (
                    <FileText className="h-5 w-5 text-muted-foreground" strokeWidth={1.4} />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[15px]">{item.title}</div>
                  {item.note ? <div className="truncate text-[12.5px] text-muted-foreground">{item.note}</div> : null}
                </div>
                <div className="flex flex-none items-center gap-1">
                  <button
                    type="button"
                    aria-label="Move earlier"
                    disabled={busy || index === 0}
                    onClick={() => handleMove(index, -1)}
                    className="grid h-8 w-8 place-items-center border border-border text-muted-foreground hover:text-foreground disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Move later"
                    disabled={busy || index === current.length - 1}
                    onClick={() => handleMove(index, 1)}
                    className="grid h-8 w-8 place-items-center border border-border text-muted-foreground hover:text-foreground disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground"
                >
                  Open
                </a>
                <button
                  type="button"
                  onClick={() => handleRemove(item)}
                  disabled={busy}
                  className="font-mono text-[10px] uppercase tracking-[0.14em] text-destructive hover:underline disabled:opacity-50"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
