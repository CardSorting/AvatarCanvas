import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FinalCTA() {
  return (
    <section className="py-32 lg:py-48 bg-black relative overflow-hidden flex items-center justify-center">
      {/* Animated gradient background with pulse */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-black to-black" />
      
      {/* Multiple animated orbs for depth */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.5, 0.2],
          y: [0, 50, 0]
        }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-primary/30 to-purple-600/20 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1.3, 1, 1.3],
          opacity: [0.2, 0.4, 0.2],
          y: [50, 0, 50]
        }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-gradient-to-l from-cyan-600/20 to-blue-900/30 rounded-full blur-[140px] pointer-events-none"
      />

      <div className="container px-4 md:px-6 relative z-10 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
        >
          <motion.div 
            className="mb-8 inline-block"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-sm font-bold text-primary uppercase tracking-widest">
              Final Step
            </span>
          </motion.div>
          
          <h2 className="text-6xl md:text-8xl lg:text-[5rem] font-bold text-white mb-6 tracking-tighter leading-[1.1]">
            Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-cyan-400">Reimagine</span> Yourself?
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
            Bring your selfie to life—instantly, beautifully, and uniquely. Join thousands discovering their artistic potential.
          </p>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block"
          >
            <Button 
              size="lg" 
              className="h-16 px-10 text-lg bg-white text-black hover:bg-gray-100 rounded-full font-semibold shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:shadow-[0_0_60px_rgba(255,255,255,0.25)] transition-all duration-300 group"
            >
              Start Creating
              <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
