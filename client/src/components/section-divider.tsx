import { motion } from "framer-motion";

interface SectionDividerProps {
  direction?: "up" | "down";
}

export function SectionDivider({ direction = "down" }: SectionDividerProps) {
  const isDown = direction === "down";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="relative h-32 bg-gradient-to-b from-black via-black to-black overflow-hidden"
    >
      {/* Glow effect */}
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-px bg-gradient-to-r from-transparent via-primary to-transparent blur-lg"
      />

      <svg
        viewBox="0 0 1200 100"
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        <motion.path
          d={
            isDown
              ? "M0,0 Q300,50 600,50 T1200,50 L1200,100 L0,100 Z"
              : "M0,50 Q300,0 600,0 T1200,0 L1200,100 L0,100 Z"
          }
          fill="url(#dividerGradient)"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        <defs>
          <linearGradient id="dividerGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgb(24,24,27)" stopOpacity="0.3" />
            <stop offset="50%" stopColor="rgb(24,24,27)" stopOpacity="1" />
            <stop offset="100%" stopColor="rgb(0,0,0)" stopOpacity="1" />
          </linearGradient>
        </defs>
      </svg>

      {/* Animated accent line with pulse */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.15, duration: 0.5, ease: "easeOut" }}
        className="absolute top-1/2 -translate-y-1/2 w-80 h-0.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary to-transparent"
      />
      
      {/* Glow accents */}
      <motion.div
        animate={{ opacity: [0, 1, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-32 h-px bg-gradient-to-r from-primary/0 via-primary to-primary/0 blur-md"
      />
      <motion.div
        animate={{ opacity: [0, 0.8, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 1.2, repeat: Infinity, delay: 0.25 }}
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-40 h-px bg-gradient-to-r from-cyan-500/0 via-cyan-500 to-cyan-500/0 blur-md"
      />
    </motion.div>
  );
}
