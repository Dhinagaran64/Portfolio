import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { profile } from "../../data/profile";
import { scrollToId } from "../../utils/helpers";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <button
          onClick={() => scrollToId("hero")}
          className="font-display text-sm font-semibold text-text-primary transition-colors hover:text-accent"
        >
          {profile.name}
          <span className="ml-2 font-mono text-xs font-normal text-text-muted">
            © {year}
          </span>
        </button>

        <div className="flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-secondary transition-colors hover:border-accent/40 hover:text-accent"
          >
            <Github size={15} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-secondary transition-colors hover:border-accent/40 hover:text-accent"
          >
            <Linkedin size={15} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-text-secondary transition-colors hover:border-accent/40 hover:text-accent"
          >
            <Mail size={15} />
          </a>
        </div>

        <button
          onClick={() => scrollToId("contact")}
          className="group flex items-center gap-1 font-mono text-xs uppercase tracking-wide text-text-muted transition-colors hover:text-accent"
        >
          Start a conversation
          <ArrowUpRight
            size={13}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </button>
      </div>
    </footer>
  );
}
