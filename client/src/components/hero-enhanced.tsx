import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, ChevronDown } from "lucide-react";
import heroBg from "@assets/generated_images/abstract_digital_art_transformation_background.png";
import { useOnboarding } from "@/context/onboarding-context";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
    },
  },
};

export function HeroEnhanced() {
  const { openOnboarding } = useOnboarding();

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
      {/* Animated background with parallax */}
      <div className="absolute inset-0 z-0">
        <motion.img
          src={heroBg}
          alt="Digital Transformation Background"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay" />
      </div>

      {/* Animated gradient orbs */}
      <motion.div
        animate={{
          y: [0, 30, 0],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-indigo-600/40 to-purple-600/20 rounded-full blur-[128px]"
      />
      <motion.div
        animate={{
          y: [30, 0, 30],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-cyan-500/30 to-blue-500/10 rounded-full blur-[128px]"
      />

      <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-4xl"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-sm text-white/80 hover:border-accent/50 hover:bg-white/10 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-accent" />
              <span>AI-Powered Avatar Generation</span>
            </motion.div>
          </motion.div>

          {/* Hero Headline */}
          <motion.div variants={itemVariants} className="mb-6">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tighter text-white leading-[1.1] mb-4">
              Transform Your Selfie{" "}
              <span className="relative inline-block">
                <motion.span
                  animate={{
                    backgroundPosition: ["0% center", "100% center"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                  className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-[length:200%_auto]"
                >
                  Into Art
                </motion.span>
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 1, duration: 1 }}
                  className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-indigo-400 to-cyan-400"
                />
              </span>
            </h1>
          </motion.div>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed font-light"
          >
            Create studio-quality avatars in seconds.
            From Cyberpunk neon to Renaissance elegance, express your digital identity through next-generation AI portraiture.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 w-full max-w-md mx-auto mb-16">
            <motion.div
              className="flex-1"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={openOnboarding}
                size="lg"
                className="w-full h-14 px-8 text-base bg-white text-black hover:bg-gray-100 rounded-full font-semibold shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(255,255,255,0.2)] transition-all duration-300"
              >
                Generate Your Avatar
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
            <motion.div
              className="flex-1"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="outline"
                size="lg"
                className="w-full h-14 px-8 text-base border-white/20 text-white hover:bg-white/5 hover:text-white rounded-full backdrop-blur-sm transition-all duration-300 font-semibold"
              >
                Explore Styles
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row justify-center gap-8 text-center sm:text-left text-sm text-gray-400"
          >
            <div>
              <p className="font-semibold text-white text-lg">10K+</p>
              <p>Avatars Created</p>
            </div>
            <div>
              <p className="font-semibold text-white text-lg">&lt; 2s</p>
              <p>Lightning-Fast Generation</p>
            </div>
            <div>
              <p className="font-semibold text-white text-lg">100%</p>
              <p>Private & Secure</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator with animation */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
      >
        <span className="text-xs uppercase tracking-widest text-white/40 font-medium">
          Scroll to explore
        </span>
        <motion.div
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-5 h-5 text-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
