
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Music2,
  VolumeX,
  Heart,
  CalendarHeart,
  Sparkles,
} from "lucide-react";

import IntroScreen from "./components/intro/IntroScreen";
import UniverseScreen from "./components/universe/UniverseScreen";

import "./App.css";

function App() {
  const [dateUnlocked, setDateUnlocked] = useState(false);
  const [entered, setEntered] = useState(false);
  const [musicOn, setMusicOn] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);
  const animationRef = useRef<number | null>(null);

  // Smooth music volume animation
  const fadeVolume = (
    audio: HTMLAudioElement,
    target: number
  ) => {
    if (animationRef.current !== null) {
      cancelAnimationFrame(animationRef.current);
    }

    const startVolume = audio.volume;
    const startTime = performance.now();
    const duration = 2500;

    const animate = (time: number) => {
      const progress = Math.min(
        (time - startTime) / duration,
        1
      );

      audio.volume =
        startVolume + (target - startVolume) * progress;

      if (progress < 1) {
        animationRef.current =
          requestAnimationFrame(animate);
      }
    };

    animationRef.current = requestAnimationFrame(animate);
  };

  // Start background music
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

  // Toggle music
  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      await startMusic();
    } else {
      fadeVolume(audio, 0);

      window.setTimeout(() => {
        audio.pause();
        audio.volume = 0;
      }, 2500);

      setMusicOn(false);
    }
  };

  // Enter birthday universe
  const handleEnter = async () => {
    if (!musicOn) {
      await startMusic();
    }

    setEntered(true);
  };

  // Unlock date question
  const handleDateClick = () => {
    setDateUnlocked(true);
  };

  return (
    <div className="app-shell">

      {/* Background Music */}
      <audio
        ref={audioRef}
        src="/music/birthday.mp4"
        loop
        preload="auto"
      />

      {/* Music Control */}
      <motion.button
        className="music-control"
        onClick={toggleMusic}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Toggle background music"
      >
        {musicOn ? (
          <Music2 size={17} />
        ) : (
          <VolumeX size={17} />
        )}

        <span>
          {musicOn ? "SOUND ON" : "SOUND OFF"}
        </span>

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

      <AnimatePresence mode="wait">

        {/* =================================
            STEP 1: DATE INVITATION SCREEN
        ================================= */}

        {!dateUnlocked ? (
          <motion.div
            key="date-gate"
            className="screen-wrapper date-gate"
            initial={{
              opacity: 0,
              scale: 0.97,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              scale: 1.06,
              filter: "blur(12px)",
            }}
            transition={{ duration: 1 }}
          >
            <motion.div
              className="date-card"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1.2,
                delay: 0.2,
              }}
            >

              {/* Top Decoration */}
              <motion.div
                className="date-icon"
                animate={{
                  y: [0, -7, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <CalendarHeart
                  size={42}
                  strokeWidth={1.1}
                />
              </motion.div>

              <motion.div
                className="date-sparkle"
                animate={{
                  opacity: [0.3, 1, 0.3],
                  rotate: [0, 20, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
              >
                <Sparkles size={22} />
              </motion.div>

              {/* Invitation Text */}
              <p className="date-subtitle">
                YOU ARE CORDIALLY INVITED
              </p>

              <h1 className="date-title">
                A Day Made
                <br />
                Just For You
              </h1>

              <div className="date-divider">
                <span />
                <Heart size={13} />
                <span />
              </div>

              <p className="date-description">
                Before we begin this little journey,
                <br />
                tell me... what is today's special date?
              </p>

              {/* Date Button */}
              <motion.button
                className="date-button"
                onClick={handleDateClick}
                whileHover={{
                  scale: 1.05,
                  y: -3,
                }}
                whileTap={{
                  scale: 0.96,
                }}
              >
                <Heart
                  size={16}
                  fill="currentColor"
                />

                <span>26 December</span>

                <Heart
                  size={16}
                  fill="currentColor"
                />
              </motion.button>

              <motion.p
                className="date-footer"
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
              >
                A LITTLE CELEBRATION OF YOU ♡
              </motion.p>

            </motion.div>

            {/* Floating Decorations */}
            <motion.div
              className="floating-heart heart-one"
              animate={{
                y: [0, -20, 0],
                rotate: [0, 15, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
            >
              ♡
            </motion.div>

            <motion.div
              className="floating-heart heart-two"
              animate={{
                y: [0, 18, 0],
                rotate: [0, -15, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
              }}
            >
              ✿
            </motion.div>

            <motion.div
              className="floating-heart heart-three"
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
            >
              ✧
            </motion.div>

          </motion.div>

        ) : !entered ? (

          /* =================================
              STEP 2: EXISTING INTRO SCREEN
          ================================= */

          <motion.div
            key="intro"
            className="screen-wrapper"
            initial={{
              opacity: 0,
              scale: 0.95,
              filter: "blur(12px)",
            }}
            animate={{
              opacity: 1,
              scale: 1,
              filter: "blur(0px)",
            }}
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

          /* =================================
              STEP 3: MAIN BIRTHDAY UNIVERSE
          ================================= */

          <motion.div
            key="universe"
            className="screen-wrapper"
            initial={{
              opacity: 0,
              scale: 0.97,
              filter: "blur(12px)",
            }}
            animate={{
              opacity: 1,
              scale: 1,
              filter: "blur(0px)",
            }}
            transition={{ duration: 1.2 }}
          >
            <UniverseScreen
              onBack={() => setEntered(false)}
            />
          </motion.div>

        )}

      </AnimatePresence>
    </div>
  );
}

export default App;
