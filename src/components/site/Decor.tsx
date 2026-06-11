import { motion } from "framer-motion";

/**
 * Decorative organic blob background — drop into any section.
 * Pure visual; pointer-events disabled.
 */
export function Blobs({
  variant = "warm",
  className = "",
}: {
  variant?: "warm" | "cool" | "mixed";
  className?: string;
}) {
  const palettes = {
    warm: ["from-coral/60 to-lavender/40", "from-lavender/50 to-turquoise/30"],
    cool: ["from-turquoise/50 to-sky/40", "from-lavender/40 to-indigo/30"],
    mixed: ["from-turquoise/50 to-coral/30", "from-lavender/50 to-sky/40"],
  } as const;
  const p = palettes[variant];
  return (
    <div className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`} aria-hidden>
      <motion.div
        animate={{ x: [0, 30, -10, 0], y: [0, -20, 10, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute -left-24 top-10 h-[420px] w-[420px] rounded-[58%_42%_60%_40%/55%_45%_55%_45%] bg-gradient-to-br ${p[0]} blur-3xl`}
      />
      <motion.div
        animate={{ x: [0, -25, 15, 0], y: [0, 18, -12, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute -right-24 bottom-0 h-[480px] w-[480px] rounded-[45%_55%_40%_60%/55%_40%_60%_45%] bg-gradient-to-br ${p[1]} blur-3xl`}
      />
    </div>
  );
}

/** Soft organic SVG divider between sections. */
export function WaveDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div className={`pointer-events-none relative h-24 -my-6 ${flip ? "rotate-180" : ""}`} aria-hidden>
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full text-lavender/25"
      >
        <path
          d="M0 60 C 240 110, 480 0, 720 50 S 1200 110, 1440 40 L1440 120 L0 120 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
