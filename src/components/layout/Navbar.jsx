import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Terminal } from "lucide-react";
import { navLinks } from "../../data/nav";
import { profile } from "../../data/profile";
import { useActiveSection } from "../../hooks/useActiveSection";
import { scrollToId, cn } from "../../utils/helpers";
import ThemeToggle from "../ui/ThemeToggle";

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useActiveSection(navLinks.map((l) => l.id));

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNav = (id) => {
    scrollToId(id);
    setOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 z-40 w-full">
      <div className="mx-auto mt-3 max-w-6xl px-4 sm:px-6">
        <nav
          className={cn(
            "flex items-center justify-between rounded-2xl border px-4 py-3 backdrop-blur-xl transition-all duration-300 sm:px-5",
            scrolled
              ? "border-border-strong bg-surface/90 shadow-xl shadow-black/30"
              : "border-border bg-surface/40 shadow-lg shadow-black/10"
          )}
        >
          <button
            onClick={() => scrollToId("hero")}
            className="flex items-center gap-2 font-display text-sm font-semibold tracking-tight text-text-primary"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <Terminal size={16} />
            </span>
            <span className="hidden sm:inline">{profile.name}</span>
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={cn(
                  "relative rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wide transition-colors",
                  activeId === link.id
                    ? "text-accent"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                {activeId === link.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-accent/10"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              onClick={() => scrollToId("contact")}
              className="hidden rounded-full bg-accent px-4 py-2 font-mono text-xs font-medium text-canvas transition-transform hover:-translate-y-0.5 sm:inline-flex"
            >
              Let's talk
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-secondary md:hidden"
              aria-label="Toggle menu"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              transition={{ duration: 0.25 }}
              className="glass-panel mt-2 overflow-hidden rounded-2xl md:hidden"
            >
              <div className="flex flex-col gap-1 p-3">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleNav(link.id)}
                    className={cn(
                      "rounded-xl px-4 py-3 text-left font-mono text-sm uppercase tracking-wide",
                      activeId === link.id
                        ? "bg-accent/10 text-accent"
                        : "text-text-secondary"
                    )}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}