import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRightLeft } from "lucide-react";
import avatarImg from "@assets/generated_images/cyberpunk_style_avatar_portrait.png";

export function Showcase() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrag = (e: React.MouseEvent | React.TouchEvent) => {
    // Simple implementation for dragging logic would go here
    // For this mock, we'll just let the user click to set position or use the range input
  };

  return (
    <section className="py-24 bg-black">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8 leading-tight">
              See the <br />
              Difference
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Our advanced AI analyzes facial structure, lighting, and mood to create 
              avatars that don't just look like you—they capture your essence in a 
              completely new dimension.
            </p>
            
            <div className="space-y-6">
              {[
                { title: "Facial Feature Retention", desc: "Maintains your unique identity while applying style" },
                { title: "Artistic Coherence", desc: "Consistent lighting and texture application" },
                { title: "High Fidelity Output", desc: "4K resolution ready for professional use" }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 font-mono text-accent">
                    0{i + 1}
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">{item.title}</h4>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-[500px] rounded-2xl overflow-hidden border border-white/10 select-none group">
            {/* Background Image (Original) */}
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=60"
              alt="Original"
              className="absolute inset-0 w-full h-full object-cover grayscale"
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

            {/* Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-full shadow-[0_0_20px_rgba(0,0,0,0.5)] flex items-center justify-center">
                <ArrowRightLeft className="w-5 h-5 text-black" />
              </div>
            </div>

            {/* Interaction Layer for Range Input */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
            />
            
            <div className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur text-xs text-white font-mono uppercase rounded">
              Original
            </div>
            <div className="absolute top-4 right-4 px-3 py-1 bg-accent/80 backdrop-blur text-xs text-white font-mono uppercase rounded">
              Cyberpunk
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
