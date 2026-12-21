
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

interface IntroScreenProps {
  onEnter: () => void;
}

const stars = Array.from({ length: 130 }, (_, i) => ({
  id: i,
  left: `${(i * 37.17) % 100}%`,
  top: `${(i * 61.31) % 100}%`,
  size: (i % 3) + 1,
  duration: 2 + (i % 5),
  delay: (i % 8) * 0.35,
}));

const particles = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 41.3) % 100}%`,
  delay: `${(i % 7) * -1.4}s`,
  duration: `${7 + (i % 6)}s`,
}));

export default function IntroScreen({ onEnter }: IntroScreenProps) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();

    setMouse({
      x: (e.clientX - rect.left - rect.width / 2) / rect.width,
      y: (e.clientY - rect.top - rect.height / 2) / rect.height,
    });
  };

  return (
    <main
      className="intro-screen"
      onMouseMove={handleMouseMove}
    >
      {/* Deep space */}
      <div className="space-bg" />

      {/* Moving nebula */}
      <motion.div
        className="nebula nebula-purple"
        animate={{
          x: [0, 35, -25, 0],
          y: [0, -20, 25, 0],
          scale: [1, 1.1, 0.96, 1],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        style={{
          translateX: mouse.x * -30,
          translateY: mouse.y * -30,
        }}
      />

      <motion.div
        className="nebula nebula-pink"
        animate={{
          x: [0, -35, 20, 0],
          y: [0, 25, -20, 0],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        style={{
          translateX: mouse.x * 45,
          translateY: mouse.y * 45,
        }}
      />

      {/* Star field */}
      <div className="stars-layer">
        {stars.map((star) => (
          <motion.span
            key={star.id}
            className="star"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
            }}
            animate={{
              opacity: [0.15, 0.9, 0.2],
              scale: [0.8, 1.5, 0.8],
            }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              delay: star.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Floating particles */}
      <div className="particles-layer">
        {particles.map((particle) => (
          <span
            key={particle.id}
            className="floating-particle"
            style={{
              left: particle.left,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>

      {/* Shooting stars */}
      <div className="shooting-star shooting-star-one" />
      <div className="shooting-star shooting-star-two" />
      <div className="shooting-star shooting-star-three" />

      {/* Moon */}
      <motion.div
        className="moon-container"
        style={{
          x: mouse.x * -18,
          y: mouse.y * -18,
        }}
        animate={{ y: [0, -12, 0] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="moon-halo" />
        <div className="moon-core" />
        <div className="moon-shadow" />
      </motion.div>

      {/* Horizon glow */}
      <div className="horizon-glow" />

      {/* Main content */}
      <motion.div
        className="intro-content"
        initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <motion.div
          className="intro-label"
          initial={{ opacity: 0, letterSpacing: "2px" }}
          animate={{ opacity: 1, letterSpacing: "6px" }}
          transition={{ duration: 2, delay: 0.7 }}
        >
          <Sparkles size={14} />
          A LITTLE WORLD FOR YOU
        </motion.div>

        <h1>
          Somewhere between
          <br />
          <span>the stars and my heart.</span>
        </h1>

        <motion.p
          className="intro-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 1.5 }}
        >
          I made something little, something magical,
          <br />
          and something that belongs only to you.
        </motion.p>

        <motion.button
          className="enter-button"
          onClick={onEnter}
          whileHover={{
            scale: 1.06,
            boxShadow: "0 0 45px rgba(180, 145, 255, 0.25)",
          }}
          whileTap={{ scale: 0.95 }}
        >
          <span>Enter your universe</span>
          <ArrowRight size={17} />
        </motion.button>
      </motion.div>

      {/* Bottom */}
      <motion.div
        className="intro-bottom-text"
        animate={{ opacity: [0.3, 0.75, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        MADE WITH LOVE · JUST FOR YOU
      </motion.div>

      {/* Vignette */}
      <div className="vignette" />
    </main>
  );
}
