import { motion } from "framer-motion";
import { useState } from "react";
import cyberpunkImg from "@assets/generated_images/cyberpunk_style_avatar_portrait.png";
import oilImg from "@assets/generated_images/renaissance_oil_painting_style_avatar.png";
import animeImg from "@assets/generated_images/anime_style_avatar_portrait.png";
import pixarImg from "@assets/generated_images/3d_pixar_style_avatar.png";
import minimalImg from "@assets/generated_images/minimal_vector_avatar_style.png";
import fashionImg from "@assets/generated_images/high-fashion_editorial_portrait.png";
import watercolorImg from "@assets/generated_images/watercolor_impressionist_avatar.png";
import vaporwaveImg from "@assets/generated_images/vaporwave_retro_aesthetic_avatar.png";
import comicImg from "@assets/generated_images/ink_comic_line_art_avatar.png";
import fantasyImg from "@assets/generated_images/fantasy_draped-light_portrait.png";

const styles = [
  {
    id: 1,
    name: "Anime",
    image: animeImg,
    description: "Expressive illustrated style",
    category: "Illustration",
    accentColor: "from-pink-500/30 to-purple-500/20"
  },
  {
    id: 2,
    name: "Studio Ghibli",
    image: oilImg,
    description: "Painterly masterpiece aesthetic",
    category: "Classic",
    accentColor: "from-amber-500/30 to-orange-500/20"
  },
  {
    id: 3,
    name: "Pixar 3D",
    image: pixarImg,
    description: "Soft clay-like render",
    category: "3D",
    accentColor: "from-blue-500/30 to-cyan-500/20"
  },
  {
    id: 4,
    name: "Minimal Vector",
    image: minimalImg,
    description: "Clean geometric design",
    category: "Digital",
    accentColor: "from-green-500/30 to-emerald-500/20"
  },
  {
    id: 5,
    name: "Cyberpunk",
    image: cyberpunkImg,
    description: "Neon-lit futuristic",
    category: "Sci-Fi",
    accentColor: "from-indigo-500/30 to-cyan-500/20"
  },
  {
    id: 6,
    name: "Fashion Editorial",
    image: fashionImg,
    description: "Luxury magazine aesthetic",
    category: "Fashion",
    accentColor: "from-rose-500/30 to-pink-500/20"
  },
  {
    id: 7,
    name: "Watercolor",
    image: watercolorImg,
    description: "Soft impressionist wash",
    category: "Fine Art",
    accentColor: "from-blue-400/30 to-purple-400/20"
  },
  {
    id: 8,
    name: "Vaporwave",
    image: vaporwaveImg,
    description: "80s/90s retro synth",
    category: "Retro",
    accentColor: "from-pink-500/30 to-blue-500/20"
  },
  {
    id: 9,
    name: "Comic Ink",
    image: comicImg,
    description: "Bold graphic novel style",
    category: "Illustration",
    accentColor: "from-yellow-500/30 to-orange-500/20"
  },
  {
    id: 10,
    name: "Fantasy Light",
    image: fantasyImg,
    description: "Ethereal magical portrait",
    category: "Fantasy",
    accentColor: "from-purple-500/30 to-violet-500/20"
  }
];

export function ArtStyleGallery() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/5 to-transparent pointer-events-none" />
      
      <div className="container px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">
              Find Your Style
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed">
              Choose from a curated gallery of unique art directions. <br className="hidden sm:block" />
              <span className="text-white font-semibold">Your vibe. Your identity. Your aesthetic.</span>
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {styles.map((style, index) => (
            <motion.div
              key={style.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              onHoverStart={() => setHoveredId(style.id)}
              onHoverEnd={() => setHoveredId(null)}
              whileHover={{ 
                rotateX: 5, 
                rotateY: -5,
                z: 20,
                transition: { duration: 0.3 }
              }}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer"
              style={{
                perspective: "1000px",
                transformStyle: "preserve-3d"
              }}
            >
              {/* Image */}
              <img
                src={style.image}
                alt={style.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-120"
              />
              
              {/* Soft shadow + color-matched accent gradient on hover */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-t ${style.accentColor} opacity-0 group-hover:opacity-100 mix-blend-screen`}
                animate={{ opacity: hoveredId === style.id ? 0.8 : 0 }}
                transition={{ duration: 0.4 }}
              />
              
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
              
              {/* Soft shadow outside */}
              <div className="absolute -inset-2 bg-gradient-to-t from-black/40 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl" />
              
              {/* Content - slides up on hover */}
              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-xs font-medium text-accent/80 uppercase tracking-widest mb-2 block">
                  {style.category}
                </span>
                <h3 className="text-xl font-bold text-white mb-2 font-serif">
                  {style.name}
                </h3>
                <p className="text-sm text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {style.description}
                </p>
              </div>

              {/* Rim light effect on hover */}
              <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/10 rounded-2xl transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
