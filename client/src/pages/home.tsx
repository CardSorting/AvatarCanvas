import { HeroEnhanced } from "@/components/hero-enhanced";
import { ArtStyleGallery } from "@/components/art-style-gallery";
import { Showcase } from "@/components/showcase";
import { Features } from "@/components/features";
import { SocialWall } from "@/components/social-wall";
import { FinalCTA } from "@/components/final-cta";
import { AmbientBackground } from "@/components/ambient-background";
import { SectionDivider } from "@/components/section-divider";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Home() {
  const { scrollY } = useScroll();
  const navBackground = useTransform(
    scrollY,
    [0, 100],
    ["rgba(0,0,0,0)", "rgba(0,0,0,0.5)"]
  );
  const navBackdropBlur = useTransform(scrollY, [0, 100], ["blur(0px)", "blur(12px)"]);
  const navBorder = useTransform(
    scrollY,
    [0, 100],
    ["rgba(255,255,255,0)", "rgba(255,255,255,0.1)"]
  );

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white relative selection:bg-primary/30 selection:text-white">
      <AmbientBackground />
      
      {/* Enhanced Navigation */}
      <motion.nav 
        style={{ 
          backgroundColor: navBackground, 
          backdropFilter: navBackdropBlur,
          borderBottom: "1px solid",
          borderColor: navBorder
        }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300"
      >
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-8 h-8 bg-gradient-to-tr from-primary to-purple-400 rounded-lg flex items-center justify-center text-white font-bold text-lg">A</div>
            <span className="font-sans text-xl font-bold tracking-tight group-hover:text-primary transition-colors">AvatarGen.</span>
          </div>
          
          {/* Desktop Menu - Floating Pill Style */}
          <div className="hidden md:flex items-center gap-1 bg-white/5 backdrop-blur-md p-1 rounded-full border border-white/10 shadow-lg">
            {["Features", "Styles", "Showcase", "Community"].map((item) => (
              <a 
                key={item} 
                href="#" 
                className="px-5 py-2 text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all duration-200"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="text-sm font-medium text-white/70 hover:text-white transition-colors">
              Login
            </button>
            <button className="px-5 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-gray-200 hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-white/70 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl pt-24 px-6 md:hidden"
        >
          <div className="flex flex-col gap-6 text-center">
            {["Features", "Styles", "Showcase", "Community"].map((item) => (
              <a key={item} href="#" className="text-2xl font-bold text-white/80 hover:text-white">
                {item}
              </a>
            ))}
            <div className="h-px bg-white/10 w-full my-4" />
            <button className="w-full py-4 bg-primary text-white font-bold rounded-xl text-lg">
              Get Started
            </button>
            <button className="w-full py-4 text-white/60 font-medium">
              Login
            </button>
          </div>
        </motion.div>
      )}

      <main className="relative z-20">
        <HeroEnhanced />
        
        <div className="relative z-20 bg-black/50 backdrop-blur-3xl">
          <SectionDivider direction="down" />
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="py-20"
          >
            <ArtStyleGallery />
          </motion.div>

          <SectionDivider direction="up" />
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="py-20"
          >
            <Showcase />
          </motion.div>

          <SectionDivider direction="down" />
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="py-20"
          >
            <Features />
          </motion.div>

          <SectionDivider direction="up" />
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="py-20"
          >
            <SocialWall />
          </motion.div>

          <SectionDivider direction="down" />
          
          <FinalCTA />
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 bg-black relative z-20">
        <div className="container px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-white/10 rounded flex items-center justify-center text-xs font-bold">A</div>
            <span className="font-sans text-xl font-bold">AvatarGen.</span>
          </div>
          <div className="flex gap-8 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors hover:underline underline-offset-4">Privacy</a>
            <a href="#" className="hover:text-white transition-colors hover:underline underline-offset-4">Terms</a>
            <a href="#" className="hover:text-white transition-colors hover:underline underline-offset-4">Instagram</a>
            <a href="#" className="hover:text-white transition-colors hover:underline underline-offset-4">Twitter</a>
          </div>
          <p className="text-xs text-gray-600">© 2024 AvatarGen AI Inc.</p>
        </div>
      </footer>
    </div>
  );
}
