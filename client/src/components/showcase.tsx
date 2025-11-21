import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRightLeft, User, Palette, Zap } from "lucide-react";
import avatarImg from "@assets/generated_images/cyberpunk_style_avatar_portrait.png";

const features = [
  {
    title: "Facial Feature Retention",
    desc: "Your unique identity and expression remain unmistakable.",
    icon: User
  },
  {
    title: "Artistic Coherence",
    desc: "Lighting, texture, color, and style are harmonized for realism.",
    icon: Palette
  },
  {
    title: "High-Fidelity Output",
    desc: "Crisp, detailed 4K renders suitable for profiles, branding, or print.",
    icon: Zap
  }
];

export function Showcase() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-32 bg-black relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
              See the <br />
              Difference
            </h2>
            <p className="text-lg text-gray-400 mb-12 leading-relaxed font-light">
              Our AI reconstructs your portrait with precision + artistry, blending your real features with the visual language of each style.
            </p>
            
            {/* Feature Points */}
            <div className="space-y-5">
              {features.map((feature, i) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.6 }}
                    onHoverStart={() => setHoveredIndex(i)}
                    onHoverEnd={() => setHoveredIndex(null)}
                    className="group flex gap-5 p-4 rounded-xl border border-white/5 hover:border-white/20 bg-gradient-to-r from-white/[0.01] to-white/[0.02] hover:from-white/[0.05] hover:to-white/[0.02] transition-all duration-300 cursor-pointer"
                  >
                    {/* Number Badge */}
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500/30 to-cyan-500/20 border border-indigo-400/30 flex items-center justify-center shrink-0 font-mono text-sm font-bold text-indigo-300 group-hover:from-indigo-500/50 group-hover:to-cyan-500/30 transition-all duration-300">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Icon className="w-4 h-4 text-indigo-400 group-hover:text-indigo-300 transition-colors" />
                        <h4 className="text-white font-bold text-base group-hover:text-indigo-100 transition-colors">{feature.title}</h4>
                      </div>
                      <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors">{feature.desc}</p>
                    </div>

                    {/* Hover Indicator */}
                    <motion.div
                      animate={{ opacity: hoveredIndex === i ? 1 : 0, x: hoveredIndex === i ? 0 : -10 }}
                      className="flex items-center justify-center shrink-0"
                    >
                      <ArrowRightLeft className="w-4 h-4 text-indigo-400" />
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Before/After Slider */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[600px] rounded-3xl overflow-hidden border border-white/10 select-none group shadow-[0_20px_60px_rgba(0,0,0,0.5)] hover:shadow-[0_30px_80px_rgba(99,102,241,0.1)] transition-all duration-500">
              {/* Background Image (Original) - Grayscale */}
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=60"
                alt="Original"
                className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              
              {/* Foreground Image (Processed) - Clip Path */}
              <div 
                className="absolute inset-0 w-full h-full overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img
                  src={avatarImg}
                  alt="Processed"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              {/* Slider Track Indicator */}
              <motion.div
                className="absolute top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-indigo-400 to-purple-400 cursor-ew-resize z-20 shadow-[0_0_30px_rgba(99,102,241,0.5)]"
                style={{ left: `${sliderPosition}%` }}
                animate={{ boxShadow: [`0_0_30px_rgba(99,102,241,0.3)`, `0_0_40px_rgba(99,102,241,0.6)`, `0_0_30px_rgba(99,102,241,0.3)`] }}
                transition={{ duration: 2, repeat: Infinity }}
              />

              {/* Slider Handle */}
              <div 
                className="absolute top-0 bottom-0 cursor-ew-resize z-20"
                style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
              >
                <motion.div
                  animate={{
                    scale: [1, 1.15, 1],
                    boxShadow: ['0_0_20px_rgba(0,0,0,0.3)', '0_0_40px_rgba(99,102,241,0.5)', '0_0_20px_rgba(0,0,0,0.3)']
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute top-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full shadow-[0_0_30px_rgba(0,0,0,0.5)] flex items-center justify-center backdrop-blur-sm"
                >
                  <motion.div animate={{ x: [0, 2, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                    <ArrowRightLeft className="w-5 h-5 text-black" />
                  </motion.div>
                </motion.div>
              </div>

              {/* Interaction Layer */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
              />
              
              {/* Labels with better styling */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="absolute top-6 left-6 px-4 py-2 bg-black/70 backdrop-blur-md border border-white/20 text-xs text-white font-semibold uppercase tracking-widest rounded-full"
              >
                Original
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute top-6 right-6 px-4 py-2 bg-gradient-to-r from-indigo-600/80 to-cyan-600/60 backdrop-blur-md border border-indigo-400/30 text-xs text-white font-semibold uppercase tracking-widest rounded-full shadow-[0_0_20px_rgba(99,102,241,0.3)]"
              >
                Cyberpunk
              </motion.div>

              {/* Drag instruction */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 text-xs text-gray-300 rounded-full"
              >
                Drag to compare
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
