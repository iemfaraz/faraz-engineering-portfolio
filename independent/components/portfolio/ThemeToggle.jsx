import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/portfolio/ThemeProvider";
import { cn } from "@/lib/utils";

export default function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Light mode" : "Dark mode"}
      className={cn(
        "inline-flex h-9 w-9 flex-none items-center justify-center rounded-sm border border-border bg-card/70 text-muted-foreground transition-all duration-200 hover:border-foreground/40 hover:bg-secondary hover:text-foreground",
        className,
      )}
    >
      {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
    </button>
  );
}
