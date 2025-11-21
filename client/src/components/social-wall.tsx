import { motion } from "framer-motion";
import cyberpunkImg from "@assets/generated_images/cyberpunk_style_avatar_portrait.png";
import oilImg from "@assets/generated_images/renaissance_oil_painting_style_avatar.png";
import animeImg from "@assets/generated_images/anime_style_avatar_portrait.png";
import pixarImg from "@assets/generated_images/3d_pixar_style_avatar.png";

// Create a masonry grid of avatars
const avatars = [
  { id: 1, src: cyberpunkImg, name: "Alex", style: "Cyberpunk" },
  { id: 2, src: oilImg, name: "Jordan", style: "Renaissance" },
  { id: 3, src: animeImg, name: "Casey", style: "Anime" },
  { id: 4, src: pixarImg, name: "Morgan", style: "3D Character" },
  { id: 5, src: cyberpunkImg, name: "Sam", style: "Cyberpunk" },
  { id: 6, src: animeImg, name: "Taylor", style: "Anime" },
  { id: 7, src: oilImg, name: "Quinn", style: "Renaissance" },
  { id: 8, src: pixarImg, name: "Riley", style: "3D Character" },
  { id: 9, src: animeImg, name: "Parker", style: "Anime" },
];

export function SocialWall() {
  return (
    <section className="py-32 lg:py-48 bg-gradient-to-b from-black via-black to-indigo-950/10 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px]"
        />
      </div>
      
      <div className="container px-4 md:px-6 lg:px-8 max-w-[1600px] mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 lg:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 lg:mb-8">
              Created By People Like You
            </h2>
            <p className="text-lg lg:text-xl text-gray-400">
              Thousands have already reinvented their digital identity. <br />
              Here are a few of the latest transformations:
            </p>
          </motion.div>
        </div>

        {/* Masonry Grid - Staggered 3D Reveal */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 lg:gap-6">
          {avatars.map((avatar, index) => (
            <motion.div
              key={`${avatar.id}-${index}`}
              initial={{ opacity: 0, scale: 0.5, rotateX: 45, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                delay: (index % 6) * 0.03, 
                duration: 0.4,
                type: "spring",
                bounce: 0.3
              }}
              whileHover={{ 
                y: -16, 
                scale: 1.12,
                rotateZ: 2,
                boxShadow: "0 20px 60px rgba(121, 40, 202, 0.3)",
                transition: { duration: 0.2 } 
              }}
              className="group relative aspect-square rounded-3xl overflow-hidden cursor-pointer shadow-lg"
            >
              {/* Avatar Image */}
              <motion.img
                src={avatar.src}
                alt={avatar.name}
                className="w-full h-full object-cover"
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />

              {/* Cinematic border and glow */}
              <motion.div 
                className="absolute inset-0 border-2 border-white/0 rounded-3xl group-hover:border-primary/50 transition-all duration-500 shadow-[inset_0_0_20px_rgba(121,40,202,0)]"
                animate={{ boxShadow: "inset 0 0 20px rgba(121,40,202,0)" }}
                whileHover={{ boxShadow: "inset 0 0 30px rgba(121,40,202,0.3)" }}
              />
              
              {/* Glass overlay with gradient */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-end justify-end p-4 rounded-3xl"
                animate={{ backdropFilter: "blur(0px)" }}
                whileHover={{ backdropFilter: "blur(4px)" }}
              >
                <div className="text-right">
                  <motion.p className="text-sm font-bold text-white mb-1">{avatar.name}</motion.p>
                  <motion.p className="text-xs text-gray-300 font-light">{avatar.style}</motion.p>
                </div>
              </motion.div>

              {/* Premium shine effect */}
              <motion.div 
                className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity bg-gradient-to-br from-white/30 via-transparent to-transparent pointer-events-none" 
                animate={{ 
                  background: ["gradient-to-br from-white/0 via-transparent to-transparent", "gradient-to-br from-white/30 via-transparent to-transparent"]
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
