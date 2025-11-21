import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function AmbientBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Smooth dampening for mouse movement
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden bg-black">
      {/* Deep space gradient base */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/20 via-black to-black" />

      {/* Animated gradient orbs that follow cursor with lag/physics feel */}
      <motion.div
        animate={{
          x: mousePosition.x * 0.05,
          y: mousePosition.y * 0.05,
        }}
        style={{ y: y1, rotate }}
        transition={{ type: "spring", damping: 50, stiffness: 50, mass: 2 }}
        className="absolute top-[-10%] left-[-10%] w-[800px] h-[800px] bg-gradient-to-r from-purple-800/30 to-blue-900/30 rounded-full blur-[150px] mix-blend-screen"
      />
      
      <motion.div
        animate={{
          x: mousePosition.x * -0.08,
          y: mousePosition.y * -0.08,
        }}
        style={{ y: y2, rotate: useTransform(scrollYProgress, [0, 1], [0, -45]) }}
        transition={{ type: "spring", damping: 40, stiffness: 40, mass: 1.5 }}
        className="absolute bottom-[-20%] right-[-10%] w-[1000px] h-[1000px] bg-gradient-to-l from-fuchsia-900/20 to-cyan-900/20 rounded-full blur-[180px] mix-blend-screen"
      />

      {/* Floating particles - Fireflies effect */}
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{
            opacity: 0,
            scale: 0,
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{
            opacity: [0, 0.8, 0],
            scale: [0, 1.5, 0],
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          transition={{
            duration: 5 + Math.random() * 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 5,
          }}
          className="absolute w-1 h-1 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]"
        />
      ))}

      {/* Animated grid pattern with perspective */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(circle at center, black, transparent 80%)'
        }} 
      />
      
      {/* Noise overlay for cinematic texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.07] mix-blend-overlay pointer-events-none" />
    </div>
  );
}
