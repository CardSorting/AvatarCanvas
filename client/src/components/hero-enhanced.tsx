import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, ChevronDown, Play } from "lucide-react";
import heroBg from "@assets/generated_images/abstract_digital_art_transformation_background.png";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export function HeroEnhanced() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 400]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const scale = useTransform(scrollY, [0, 1000], [1, 1.2]);

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-black/0 perspective-[1000px]">
      {/* Parallax Background */}
      <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
        <motion.img
          src={heroBg}
          alt="Digital Transformation Background"
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black" />
      </motion.div>

      <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ opacity }}
          className="w-full max-w-5xl"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-8 flex justify-center">
            <motion.div
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(121, 40, 202, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 hover:border-primary/50 transition-all cursor-pointer shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-sm font-medium text-white/90 tracking-wide">AI-Powered Avatar Generation v2.0</span>
            </motion.div>
          </motion.div>

          {/* Hero Headline - More bespoke typography */}
          <motion.div variants={itemVariants} className="mb-8 lg:mb-12 relative">
             {/* Decorative elements behind text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-cyan-500/20 blur-[80px] -z-10 rounded-full" />
            
            <h1 className="text-6xl md:text-8xl lg:text-[7rem] xl:text-[8rem] font-bold tracking-tighter text-white leading-[0.95] md:leading-[0.9]">
              <span className="block text-white/40 font-serif italic text-4xl md:text-6xl lg:text-7xl mb-2 font-light tracking-normal">Redefine yourself</span>
              <span className="block bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/50">Transform</span>
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
                 <span>Reality</span>
                 <motion.span 
                    className="relative inline-flex items-center justify-center w-[1.5em] h-[0.6em] md:h-[0.8em] rounded-full overflow-hidden border border-white/20 glass-panel mx-2"
                    whileHover={{ width: "2.5em" }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                 >
                    <motion.span 
                      className="absolute inset-0 bg-gradient-to-r from-primary via-purple-500 to-pink-500 opacity-80"
                      animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }}
                      transition={{ duration: 1.5, repeat: Infinity, repeatType: "mirror" }}
                    />
                    <span className="relative text-2xl md:text-4xl font-sans text-white font-bold tracking-widest z-10">AI</span>
                 </motion.span>
                 <span className="font-serif italic font-light text-primary">Into Art</span>
              </div>
            </h1>
          </motion.div>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed font-light tracking-wide"
          >
            Create studio-quality avatars in seconds. From <span className="text-white font-medium border-b border-primary/50">Cyberpunk neon</span> to <span className="text-white font-medium border-b border-pink-500/50">Renaissance elegance</span>, express your digital identity through next-generation AI portraiture.
          </motion.p>

          {/* CTA Buttons - Magnetic Effect */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 justify-center items-center w-full max-w-lg mx-auto mb-20">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto"
            >
              <Button
                size="lg"
                className="w-full sm:w-auto min-w-[200px] h-14 px-8 text-base bg-white text-black hover:bg-white/90 rounded-full font-bold shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.5)] transition-all duration-300"
              >
                Generate Avatar
                <Sparkles className="ml-2 w-5 h-5 text-purple-600" />
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto"
            >
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto min-w-[200px] h-14 px-8 text-base border-white/10 bg-white/5 backdrop-blur-md text-white hover:bg-white/10 hover:border-white/30 rounded-full transition-all duration-300 font-medium group"
              >
                <div className="mr-3 flex items-center justify-center w-8 h-8 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors">
                  <Play className="w-3 h-3 fill-white" />
                </div>
                Watch Demo
              </Button>
            </motion.div>
          </motion.div>

          {/* Trust signals - Glass card style */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl mx-auto"
          >
            {[
              { label: "Avatars Created", value: "10K+" },
              { label: "Generation Time", value: "< 2s" },
              { label: "Art Styles", value: "50+" },
              { label: "Privacy", value: "Secure" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="glass-card p-4 rounded-2xl text-center flex flex-col items-center justify-center border-t border-l border-white/10 border-b-0 border-r-0 bg-gradient-to-br from-white/5 to-transparent"
              >
                <p className="font-bold text-white text-2xl mb-1">{stat.value}</p>
                <p className="text-xs uppercase tracking-widest text-white/40 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity }}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer pointer-events-none"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-white/50 to-transparent" />
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-medium mt-2">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
