import { motion } from "framer-motion";
import { Sparkles, Zap, Palette, Shield, Repeat2, Users } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "High-Definition Outputs",
    description: "Ultra-sharp 4K avatars ready for any platform or layout."
  },
  {
    icon: Repeat2,
    title: "Multiple Variations Per Style",
    description: "Explore creative alternatives until you find the perfect look."
  },
  {
    icon: Palette,
    title: "Curated Art Direction",
    description: "Every style is professionally designed for consistency and visual polish."
  },
  {
    icon: Zap,
    title: "Quick Turnaround",
    description: "Your avatar appears in seconds—no waiting, no complexity."
  },
  {
    icon: Shield,
    title: "Privacy & Safety",
    description: "Your photos are processed securely and never stored."
  },
  {
    icon: Users,
    title: "Perfect for Everything",
    description: "Social media, personal branding, gaming, content creation, and more."
  }
];

export function Features() {
  return (
    <section className="py-32 lg:py-48 bg-black relative overflow-hidden">
      {/* Dynamic animated background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ 
            opacity: [0.1, 0.25, 0.1],
            x: [0, 30, 0]
          }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-b from-primary/20 to-transparent rounded-full blur-[100px]"
        />
        <motion.div 
          animate={{ 
            opacity: [0.1, 0.2, 0.1],
            x: [0, -30, 0]
          }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-gradient-to-t from-cyan-600/15 to-transparent rounded-full blur-[100px]"
        />
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="container px-4 md:px-6 lg:px-8 max-w-[1600px] mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 lg:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 lg:mb-8">
              Crafted for Expression
            </h2>
            <p className="text-xl lg:text-2xl text-gray-400 leading-relaxed font-light">
              Designed to elevate your digital presence—beautifully and effortlessly.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, rotateX: 20, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ 
                  delay: index * 0.05, 
                  duration: 0.4,
                  type: "spring",
                  bounce: 0.3
                }}
                whileHover={{ 
                  y: -16,
                  scale: 1.05,
                  boxShadow: "0 30px 80px rgba(121,40,202,0.2)",
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.95 }}
                className="group relative p-8 lg:p-12 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.01] hover:border-primary/50 transition-all duration-300 backdrop-blur-md overflow-hidden shadow-xl"
              >
                {/* Animated gradient background */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                  animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
                  transition={{ duration: 5, repeat: Infinity }}
                />
                
                <div className="relative z-10">
                  <motion.div 
                    className="w-14 h-14 lg:w-16 lg:h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 flex items-center justify-center mb-6 lg:mb-8 group-hover:from-primary/40 group-hover:to-primary/10 transition-all duration-300 shadow-lg"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.1 }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Icon className="w-6 h-6 lg:w-8 lg:h-8 text-primary group-hover:text-accent transition-colors" />
                    </motion.div>
                  </motion.div>
                  
                  <h3 className="text-lg lg:text-2xl font-bold text-white mb-3 lg:mb-4 font-sans">
                    {feature.title}
                  </h3>
                  <p className="text-sm lg:text-base text-gray-300 leading-relaxed lg:leading-relaxed font-light">
                    {feature.description}
                  </p>
                </div>

                {/* Premium shine with animated clip */}
                <motion.div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12"
                  animate={{ x: [-100, 500] }}
                  transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
