import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useRef } from "react";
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
    description: "Soft shading, stylized proportions, vivid personality",
    category: "Illustration",
    accentColor: "from-pink-500 to-purple-600"
  },
  {
    id: 2,
    name: "Studio Ghibli",
    image: oilImg,
    description: "Hand-painted charm with warm, cinematic palettes",
    category: "Classic",
    accentColor: "from-amber-500 to-orange-600"
  },
  {
    id: 3,
    name: "Pixar 3D",
    image: pixarImg,
    description: "Rounded forms, subtle lighting, animated-film presence",
    category: "3D",
    accentColor: "from-blue-500 to-cyan-600"
  },
  {
    id: 4,
    name: "Minimal Vector",
    image: minimalImg,
    description: "Bold lines, modern flat design, graphic simplicity",
    category: "Digital",
    accentColor: "from-green-500 to-emerald-600"
  },
  {
    id: 5,
    name: "Cyberpunk",
    image: cyberpunkImg,
    description: "Vibrant highlights, holographic textures, edgy sci-fi energy",
    category: "Sci-Fi",
    accentColor: "from-indigo-500 to-cyan-600"
  },
  {
    id: 6,
    name: "Fashion Editorial",
    image: fashionImg,
    description: "High-contrast lighting, elegant composition, couture flair",
    category: "Fashion",
    accentColor: "from-rose-500 to-pink-600"
  },
  {
    id: 7,
    name: "Watercolor",
    image: watercolorImg,
    description: "Loose brushwork with organic color bleeding",
    category: "Fine Art",
    accentColor: "from-blue-400 to-purple-500"
  },
  {
    id: 8,
    name: "Vaporwave",
    image: vaporwaveImg,
    description: "Dreamy gradients, 80s/90s surrealism, soft neon haze",
    category: "Retro",
    accentColor: "from-pink-500 to-blue-500"
  },
  {
    id: 9,
    name: "Comic Ink",
    image: comicImg,
    description: "Bold outlines, dramatic shading, expressive detail",
    category: "Illustration",
    accentColor: "from-yellow-500 to-orange-600"
  },
  {
    id: 10,
    name: "Fantasy Light",
    image: fantasyImg,
    description: "Glowing ambient light, mystical atmosphere",
    category: "Fantasy",
    accentColor: "from-purple-500 to-violet-600"
  }
];

export function ArtStyleGallery() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="py-24 lg:py-40 bg-black relative overflow-hidden perspective-[2000px]">
      {/* Dynamic Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
         <motion.div 
            style={{ y: useTransform(scrollYProgress, [0, 1], [0, -200]) }}
            className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]"
         />
         <motion.div 
            style={{ y: useTransform(scrollYProgress, [0, 1], [0, 200]) }}
            className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]"
         />
      </div>
      
      <div className="container px-4 md:px-6 lg:px-8 max-w-[1600px] mx-auto relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-20 lg:mb-32">
          <motion.div style={{ opacity, y }}>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 mb-8 tracking-tight">
              Find Your Style
            </h2>
            <p className="text-xl md:text-2xl text-gray-400 leading-relaxed max-w-3xl mx-auto font-light">
              A curated library of distinctive art directions— <br className="hidden sm:block" />
              <span className="text-white font-medium">each crafted to help you express your vibe, your identity, your aesthetic.</span>
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6 lg:gap-8 perspective-[1000px]">
          {styles.map((style, index) => (
            <motion.div
              key={style.id}
              initial={{ opacity: 0, y: 100, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                delay: index * 0.05, 
                duration: 0.8,
                type: "spring",
                bounce: 0.3
              }}
              onHoverStart={() => setHoveredId(style.id)}
              onHoverEnd={() => setHoveredId(null)}
              whileHover={{ 
                y: -20,
                scale: 1.05,
                zIndex: 50,
                transition: { duration: 0.4, ease: "easeOut" }
              }}
              className="group relative aspect-[3/4] rounded-3xl overflow-hidden cursor-pointer bg-gray-900 shadow-2xl transform-gpu"
            >
              {/* Image */}
              <motion.img
                src={style.image}
                alt={style.name}
                className="w-full h-full object-cover"
                animate={{ 
                   scale: hoveredId === style.id ? 1.15 : 1 
                }}
                transition={{ duration: 0.7 }}
              />
              
              {/* Cinematic Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${style.accentColor.replace('from-', 'from-').replace('to-', 'to-')} opacity-0 group-hover:opacity-40 mix-blend-overlay transition-opacity duration-500`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
              
              {/* Glass Reflection Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 w-full p-6 flex flex-col justify-end h-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                <motion.div
                   initial={{ opacity: 0.8, y: 0 }}
                   animate={{ 
                      opacity: hoveredId === style.id ? 1 : 0.8,
                      y: hoveredId === style.id ? 0 : 10
                   }}
                >
                   <span className="inline-block px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white/90 bg-white/10 backdrop-blur-md rounded-full mb-3 border border-white/10 shadow-lg">
                     {style.category}
                   </span>
                   <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
                     {style.name}
                   </h3>
                   <div className="h-0 overflow-hidden group-hover:h-auto transition-all duration-500">
                      <p className="text-sm text-gray-300 pt-2 border-t border-white/10 mt-2 leading-relaxed font-light">
                        {style.description}
                      </p>
                   </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
