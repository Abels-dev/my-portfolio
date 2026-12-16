"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Copy, FileText, Github, Moon, Search, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { navItems } from "@/components/portfolio/constants";

type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
  cvPath: string;
  githubUrl: string;
  email: string;
};

type CommandAction = {
  id: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
};

export function CommandPalette({
  open,
  onClose,
  cvPath,
  githubUrl,
  email,
}: CommandPaletteProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const actions = useMemo<CommandAction[]>(() => {
    const cleanEmail = email.replace(/^mailto:/i, "");
    const sectionActions: CommandAction[] = navItems.map((item) => ({
      id: `jump-${item.id}`,
      label: `Jump to ${item.label}`,
      hint: item.index,
      icon: <ArrowRight size={14} />,
      run: () => {
        document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
      },
    }));

    return [
      ...sectionActions,
      {
        id: "toggle-theme",
        label: resolvedTheme === "dark" ? "Switch to Light Paper Mode" : "Switch to Dark Studio Mode",
        hint: "Theme",
        icon: resolvedTheme === "dark" ? <Sun size={14} /> : <Moon size={14} />,
        run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
      {
        id: "copy-email",
        label: `Copy Email (${cleanEmail})`,
        hint: "Clipboard",
        icon: <Copy size={14} />,
        run: () => {
          void navigator.clipboard?.writeText(cleanEmail);
          toast.success("Email copied to clipboard");
        },
      },
      {
        id: "open-cv",
        label: "Open Resume / CV",
        hint: "PDF",
        icon: <FileText size={14} />,
        run: () => {
          window.open(cvPath, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "open-github",
        label: "Open GitHub Profile",
        hint: "External",
        icon: <Github size={14} />,
        run: () => {
          window.open(githubUrl, "_blank", "noopener,noreferrer");
        },
      },
    ];
  }, [cvPath, email, githubUrl, resolvedTheme, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q),
    );
  }, [actions, query]);

  const safeIndex = filtered.length > 0 ? Math.min(selectedIndex, filtered.length - 1) : 0;

  const handleClose = () => {
    setQuery("");
    setSelectedIndex(0);
    onClose();
  };

  const execute = (action: CommandAction) => {
    handleClose();
    action.run();
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-[15vh] backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
          >
            <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3.5">
              <Search size={15} className="text-[var(--muted)]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setSelectedIndex((i) =>
                      filtered.length ? (i - 1 + filtered.length) % filtered.length : 0,
                    );
                  } else if (e.key === "Enter" && filtered[safeIndex]) {
                    e.preventDefault();
                    execute(filtered[safeIndex]);
                  }
                }}
                placeholder="Type a command or jump to section..."
                className="w-full bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-[var(--muted)]"
              />
              <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-6 text-center text-xs text-[var(--muted)]">
                  No matching commands.
                </p>
              ) : (
                filtered.map((action, index) => {
                  const active = index === safeIndex;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(index)}
                      onClick={() => execute(action)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors ${
                        active
                          ? "bg-[var(--accent)] text-[var(--accent-fg)]"
                          : "text-[var(--text)] hover:bg-[var(--bg-muted)]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-xs font-medium">
                        {action.icon}
                        <span>{action.label}</span>
                      </span>
                      <span
                        className={`font-mono text-[10px] ${
                          active ? "text-[var(--accent-fg)] opacity-80" : "text-[var(--muted)]"
                        }`}
                      >
                        {action.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

