import { HeroEnhanced } from "@/components/hero-enhanced";
import { ArtStyleGallery } from "@/components/art-style-gallery";
import { Showcase } from "@/components/showcase";
import { Features } from "@/components/features";
import { SocialWall } from "@/components/social-wall";
import { FinalCTA } from "@/components/final-cta";
import { AmbientBackground } from "@/components/ambient-background";
import { SectionDivider } from "@/components/section-divider";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white relative">
      <AmbientBackground />
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 pointer-events-none">
        <div className="container mx-auto flex justify-between items-center">
          <div className="pointer-events-auto">
            <span className="font-serif text-2xl font-bold tracking-tighter">AvatarGen.</span>
          </div>
          <div className="pointer-events-auto hidden md:flex items-center gap-8 bg-black/50 backdrop-blur-md px-8 py-3 rounded-full border border-white/10">
            <a href="#" className="text-sm font-medium hover:text-accent transition-colors">Features</a>
            <a href="#" className="text-sm font-medium hover:text-accent transition-colors">Styles</a>
            <a href="#" className="text-sm font-medium hover:text-accent transition-colors">Showcase</a>
            <a href="#" className="text-sm font-medium hover:text-accent transition-colors">Community</a>
          </div>
          <div className="pointer-events-auto">
            <button className="px-6 py-2 bg-white text-black text-sm font-medium rounded-full hover:bg-gray-200 transition-colors">
              Login
            </button>
          </div>
        </div>
      </nav>

      <main className="relative z-20">
        <HeroEnhanced />
        
        <SectionDivider direction="down" />
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <ArtStyleGallery />
        </motion.div>

        <SectionDivider direction="up" />
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Showcase />
        </motion.div>

        <SectionDivider direction="down" />
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Features />
        </motion.div>

        <SectionDivider direction="up" />
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <SocialWall />
        </motion.div>

        <SectionDivider direction="down" />
        
        <FinalCTA />
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 bg-black relative z-20">
        <div className="container px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <span className="font-serif text-xl font-bold">AvatarGen.</span>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
          </div>
          <p className="text-xs text-gray-600">© 2024 AvatarGen AI Inc.</p>
        </div>
      </footer>
    </div>
  );
}
