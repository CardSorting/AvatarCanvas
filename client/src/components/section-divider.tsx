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
      className="relative h-20 bg-black overflow-hidden"
    >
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
          fill="rgb(24,24,27)"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </svg>

      {/* Animated accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="absolute top-1/2 -translate-y-1/2 w-96 h-1 left-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent to-transparent"
      />
    </motion.div>
  );
}
