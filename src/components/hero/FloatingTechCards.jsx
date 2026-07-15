import { motion } from "framer-motion";
import * as SiIcons from "react-icons/si";
import { Box, Database, Container, CreditCard } from "lucide-react";

// Resolves a brand icon by name with a safe fallback, since Simple Icons
// occasionally renames exports between package versions.
function si(candidateNames, fallbackIcon) {
  for (const candidate of candidateNames) {
    if (SiIcons[candidate]) return SiIcons[candidate];
  }
  return fallbackIcon;
}

const cards = [
  { Icon: si(["SiLaravel"], Box), label: "Laravel", pos: "top-[6%] -left-4 sm:left-2", delay: 0, color: "text-[#FF2D20]" },
  { Icon: si(["SiRedis"], Database), label: "Redis", pos: "top-[38%] -right-4 sm:right-0", delay: 1.2, color: "text-[#DC382D]" },
  { Icon: si(["SiDocker"], Container), label: "Docker", pos: "bottom-[16%] -left-6 sm:left-0", delay: 2.1, color: "text-[#2496ED]" },
  { Icon: si(["SiMysql"], Database), label: "MySQL", pos: "bottom-[2%] right-2 sm:right-8", delay: 0.6, color: "text-[#4479A1]" },
  { Icon: si(["SiStripe"], CreditCard), label: "Stripe", pos: "top-[2%] right-1/4", delay: 1.8, color: "text-[#635BFF]" },
];

export default function FloatingTechCards() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
      {cards.map(({ Icon, label, pos, delay, color }) => (
        <motion.div
          key={label}
          className={`animate-float glass-panel absolute flex items-center gap-2 rounded-xl px-3 py-2 shadow-lg shadow-black/30 ${pos}`}
          style={{ animationDelay: `${delay}s` }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.8 + delay * 0.2 }}
        >
          <Icon className={color} size={16} />
          <span className="font-mono text-xs text-text-secondary">{label}</span>
        </motion.div>
      ))}
    </div>
  );
}
