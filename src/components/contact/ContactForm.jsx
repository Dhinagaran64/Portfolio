import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, XCircle } from "lucide-react";
import { profile } from "../../data/profile";

const initialForm = { name: "", email: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setForm(initialForm);
    } catch {
      setStatus("error");
    } finally {
      setTimeout(() => setStatus("idle"), 3500);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit}
      className="glass-panel glow-border relative overflow-hidden rounded-3xl p-6 sm:p-8"
    >
      <AnimatePresence>
        {(status === "sent" || status === "error") && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-surface/95 backdrop-blur-sm"
          >
            {status === "sent" ? (
              <>
                <CheckCircle2 size={36} className="text-accent" />
                <p className="font-display text-lg font-semibold text-text-primary">
                  Message sent!
                </p>
                <p className="max-w-xs text-center text-sm text-text-muted">
                  Thanks for reaching out — I'll get back to you soon.
                </p>
              </>
            ) : (
              <>
                <XCircle size={36} className="text-warm" />
                <p className="font-display text-lg font-semibold text-text-primary">
                  Something went wrong
                </p>
                <p className="max-w-xs text-center text-sm text-text-muted">
                  Please email me directly at {profile.email}
                </p>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mb-6 flex items-center gap-2 font-mono text-xs text-text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        contact_form.jsx
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="font-mono text-xs uppercase tracking-wide text-text-muted">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Jane Doe"
            className="rounded-xl border border-border bg-canvas/40 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted outline-none transition-colors focus:border-accent/50"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="font-mono text-xs uppercase tracking-wide text-text-muted">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="jane@company.com"
            className="rounded-xl border border-border bg-canvas/40 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted outline-none transition-colors focus:border-accent/50"
          />
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2">
        <label htmlFor="message" className="font-mono text-xs uppercase tracking-wide text-text-muted">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell me a bit about the role or project…"
          className="resize-none rounded-xl border border-border bg-canvas/40 px-4 py-3 text-sm text-text-primary placeholder:text-text-muted outline-none transition-colors focus:border-accent/50"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-mono text-sm font-medium text-canvas transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        <Send size={15} />
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
    </motion.form>
  );
}