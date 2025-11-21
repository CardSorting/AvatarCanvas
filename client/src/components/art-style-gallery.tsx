import { motion } from "framer-motion";
import cyberpunkImg from "@assets/generated_images/cyberpunk_style_avatar_portrait.png";
import oilImg from "@assets/generated_images/renaissance_oil_painting_style_avatar.png";
import animeImg from "@assets/generated_images/anime_style_avatar_portrait.png";
import pixarImg from "@assets/generated_images/3d_pixar_style_avatar.png";

const styles = [
  {
    id: 1,
    name: "Cyberpunk",
    image: cyberpunkImg,
    description: "Neon-lit futuristic aesthetic",
    category: "Sci-Fi"
  },
  {
    id: 2,
    name: "Renaissance",
    image: oilImg,
    description: "Classic oil painting mastery",
    category: "Classic"
  },
  {
    id: 3,
    name: "Anime",
    image: animeImg,
    description: "Studio Ghibli inspired",
    category: "Illustration"
  },
  {
    id: 4,
    name: "3D Character",
    image: pixarImg,
    description: "Soft clay-like 3D render",
    category: "3D"
  }
];

export function ArtStyleGallery() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="container px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
              Curated Art Styles
            </h2>
            <p className="text-gray-400 text-lg max-w-md">
              Choose from our premium collection of artistic styles trained on masterpiece datasets.
            </p>
          </div>
          <div className="flex gap-2">
            {["All", "Sci-Fi", "Classic", "3D"].map((filter, i) => (
              <button
                key={filter}
                className={`px-4 py-2 rounded-full text-sm border transition-all duration-300 ${
                  i === 0 
                    ? "bg-white text-black border-white" 
                    : "bg-transparent text-gray-400 border-white/10 hover:border-white/30 hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {styles.map((style, index) => (
            <motion.div
              key={style.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer"
            >
              <img
                src={style.image}
                alt={style.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              
              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-xs font-medium text-accent uppercase tracking-wider mb-2 block">
                  {style.category}
                </span>
                <h3 className="text-2xl font-bold text-white mb-1 font-serif">
                  {style.name}
                </h3>
                <p className="text-sm text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                  {style.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
