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
    <section className="py-32 bg-zinc-950 relative overflow-hidden">
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6">
              Created By People Like You
            </h2>
            <p className="text-lg text-gray-400">
              Thousands of avatars created. <br />
              Join the community reimagining their digital identity.
            </p>
          </motion.div>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {avatars.map((avatar, index) => (
            <motion.div
              key={`${avatar.id}-${index}`}
              initial={{ opacity: 0, scale: 0.7, rotateY: 20 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              whileHover={{ y: -12, scale: 1.08, transition: { duration: 0.3 } }}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Avatar Image */}
              <img
                src={avatar.src}
                alt={avatar.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Minimal border and overlay */}
              <div className="absolute inset-0 border border-white/10 rounded-2xl group-hover:border-white/30 transition-colors duration-300" />
              
              {/* Soft floating overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-end justify-end p-3">
                <div className="text-right">
                  <p className="text-xs font-medium text-white">{avatar.name}</p>
                  <p className="text-xs text-gray-300">{avatar.style}</p>
                </div>
              </div>

              {/* Subtle shine effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity bg-gradient-to-br from-white/10 to-transparent" />
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-20 text-center"
        >
          <button className="px-8 py-4 rounded-full bg-white text-black font-medium text-lg hover:bg-gray-200 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]">
            Start Creating
          </button>
        </motion.div>
      </div>
    </section>
  );
}
