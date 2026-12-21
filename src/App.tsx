
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music2, VolumeX } from "lucide-react";
import IntroScreen from "./components/intro/IntroScreen";
import UniverseScreen from "./components/universe/UniverseScreen";

function App() {
  const [entered, setEntered] = useState(false);
  const [musicOn, setMusicOn] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);
  const animationRef = useRef<number | null>(null);

  const fadeVolume = (audio: HTMLAudioElement, target: number) => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }

    const startVolume = audio.volume;
    const startTime = performance.now();
    const duration = 2500;

    const animate = (time: number) => {
      const progress = Math.min((time - startTime) / duration, 1);

      audio.volume =
        startVolume + (target - startVolume) * progress;

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animationRef.current = requestAnimationFrame(animate);
  };

  const startMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      audio.volume = 0;
      await audio.play();
      fadeVolume(audio, 0.2);
      setMusicOn(true);
    } catch (error) {
      console.error("Music playback failed:", error);
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      await startMusic();
    } else {
      fadeVolume(audio, 0);

      window.setTimeout(() => {
        audio.pause();
      }, 2500);

      setMusicOn(false);
    }
  };

  const handleEnter = async () => {
    if (!musicOn) {
      await startMusic();
    }

    setEntered(true);
  };

  return (
    <div className="app-shell">
      <audio
        ref={audioRef}
        src="/music/birthday.mp4"
        loop
        preload="auto"
      />

      {/* Background music control */}
      <motion.button
        className="music-control"
        onClick={toggleMusic}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Toggle music"
      >
        {musicOn ? (
          <Music2 size={17} />
        ) : (
          <VolumeX size={17} />
        )}

        <span>{musicOn ? "SOUND ON" : "SOUND OFF"}</span>

        {musicOn && (
          <span className="music-bars">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
        )}
      </motion.button>

      {/* Screen transition */}
      <AnimatePresence mode="wait">
        {!entered ? (
          <motion.div
            key="intro"
            className="screen-wrapper"
            exit={{
              opacity: 0,
              scale: 1.06,
              filter: "blur(12px)",
            }}
            transition={{ duration: 1.2 }}
          >
            <IntroScreen onEnter={handleEnter} />
          </motion.div>
        ) : (
          <motion.div
            key="universe"
            className="screen-wrapper"
            initial={{ opacity: 0, scale: 0.97, filter: "blur(12px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.2 }}
          >
            <UniverseScreen onBack={() => setEntered(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
