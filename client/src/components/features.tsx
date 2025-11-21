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
    <section className="py-32 bg-black relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/10 via-transparent to-transparent" />
      
      <div className="container px-4 md:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">
              Crafted for Expression
            </h2>
            <p className="text-xl text-gray-400 leading-relaxed">
              Designed to elevate your digital presence—beautifully and effortlessly.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.6 }}
                whileHover={{ y: -12, transition: { duration: 0.3 } }}
                whileTap={{ scale: 0.98 }}
                className="group relative p-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.02] to-white/[0.01] hover:border-white/20 transition-all duration-300 backdrop-blur-sm overflow-hidden"
              >
                {/* Soft gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-accent/10 group-hover:border-accent/30 transition-all duration-300">
                    <Icon className="w-6 h-6 text-accent group-hover:scale-110 transition-transform" />
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-3 font-serif">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Subtle shine effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
