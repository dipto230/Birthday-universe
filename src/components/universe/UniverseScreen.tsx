
import { useState } from "react";

import { motion, AnimatePresence } from "framer-motion";

import {
  Camera,
  Mail,
  Gift,
  Eye,
  ArrowUpRight,
  X,
  Sparkles,
  Flower2,
} from "lucide-react";

import "./UniverseScreen.css";

import LetterScreen from "../letter/LetterScreen";
import BirthdayWishSection from "../../sections/birthday-wish/BirthdayWishSection";
import HerJourneySection from "../../sections/her-journey/HerJourneySection";
import EyesAnimation from "../surprises/EyesAnimation";

interface UniverseScreenProps {
  onBack: () => void;
}

const portals = [
  {
    id: "memories",
    title: "Her Journey",
    subtitle: "A beautiful soul, a thousand little victories",
    icon: Camera,
    number: "01",
    color: "lavender",
  },
  {
    id: "letter",
    title: "A Letter For You",
    subtitle: "Something I never want to forget saying",
    icon: Mail,
    number: "02",
    color: "pearl",
  },
  {
    id: "birthday",
    title: "Birthday Wish",
    subtitle: "A little surprise waiting for you",
    icon: Gift,
    number: "03",
    color: "gold",
  },
  {
    id: "eyes",
    title: "Your Eyes",
    subtitle: "The most beautiful view in my universe",
    icon: Eye,
    number: "04",
    color: "lavender",
  },
];

const portalMessages: Record<string, string> = {
  memories:
    "Every chapter of your life tells a story of courage, strength and beautiful growth. Every little victory matters. And I hope you never forget how extraordinary you are.",
};

const petals = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${(i * 43.7) % 100}%`,
  delay: `${(i % 8) * 1.5}s`,
  duration: `${12 + (i % 9)}s`,
  size: `${8 + (i % 5) * 3}px`,
}));

const floatingHearts = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${(i * 67.3) % 100}%`,
  delay: `${(i % 6) * 2}s`,
  duration: `${10 + (i % 5) * 3}s`,
  size: `${12 + (i % 4) * 5}px`,
}));

export default function UniverseScreen({
  onBack,
}: UniverseScreenProps) {
  const [activePortal, setActivePortal] = useState<string | null>(null);

  const [showBirthday, setShowBirthday] = useState(false);

  const [showHerJourney, setShowHerJourney] = useState(false);

  const [showEyesAnimation, setShowEyesAnimation] = useState(false);

  const selectedPortal = portals.find(
    (portal) => portal.id === activePortal
  );

  // Her Journey
  if (showHerJourney) {
    return <HerJourneySection />;
  }

  // Birthday Wish
  if (showBirthday) {
    return (
      <BirthdayWishSection
        onBack={() => setShowBirthday(false)}
      />
    );
  }

  // Your Eyes Animation
  if (showEyesAnimation) {
    return (
      <EyesAnimation
        onBack={() => setShowEyesAnimation(false)}
      />
    );
  }

  // Letter
  if (activePortal === "letter") {
    return (
      <LetterScreen
        onBack={() => setActivePortal(null)}
      />
    );
  }

  return (
    <main className="universe-screen korean-theme">

      {/* Background */}
      <div className="universe-bg" />
      <div className="universe-soft-light light-one" />
      <div className="universe-soft-light light-two" />
      <div className="universe-soft-light light-three" />
      <div className="universe-grain" />

      {/* Clouds */}
      <div className="korean-cloud cloud-one">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="korean-cloud cloud-two">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="korean-cloud cloud-three">
        <span />
        <span />
        <span />
      </div>

      {/* Floating Petals */}
      <div className="universe-petals">
        {petals.map((petal) => (
          <span
            key={petal.id}
            className="floating-petal"
            style={{
              left: petal.left,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
              width: petal.size,
              height: petal.size,
            }}
          />
        ))}
      </div>

      {/* Floating Hearts */}
      <div className="universe-floating-hearts">
        {floatingHearts.map((heart) => (
          <span
            key={heart.id}
            className="floating-heart"
            style={{
              left: heart.left,
              animationDelay: heart.delay,
              animationDuration: heart.duration,
              fontSize: heart.size,
            }}
          >
            ♡
          </span>
        ))}
      </div>

      {/* Corner Decorations */}
      <div className="corner-flower corner-flower-left">
        ❀
      </div>

      <div className="corner-flower corner-flower-right">
        ✿
      </div>

      {/* Header */}
      <header className="universe-header">
        <motion.div
          className="universe-brand"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="universe-brand-icon">
            <Flower2 size={17} />
          </span>

          <span className="universe-brand-text">
            A LITTLE WORLD OF LOVE
          </span>
        </motion.div>

        <motion.button
          className="universe-back"
          onClick={onBack}
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.96 }}
        >
          <span>←</span>
          Back to the stars
        </motion.button>
      </header>

      {/* Intro */}
      <motion.section
        className="universe-intro"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <div className="intro-decoration">
          <span className="intro-line" />
          <Flower2 size={15} />
          <span className="intro-line" />
        </div>

        <p className="universe-eyebrow">
          A WORLD MADE WITH LOVE
        </p>

        <h1>
          Welcome to
          <br />
          <span className="universe-title-highlight">
            your little universe.
          </span>
        </h1>

        <p className="universe-description">
          There are little pieces of my heart hidden
          <br className="desktop-break" />
          in every corner of this world.
        </p>

        <motion.div
          className="intro-bottom-sparkle"
          animate={{
            opacity: [0.5, 1, 0.5],
            scale: [0.9, 1.1, 0.9],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ♡
        </motion.div>
      </motion.section>

      {/* Four Portals */}
      <motion.section
        className="portal-grid"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.15,
            },
          },
        }}
      >
        {portals.map((portal) => {
          const Icon = portal.icon;

          return (
            <motion.button
              key={portal.id}
              className={`portal-card portal-${portal.color}`}
              variants={{
                hidden: {
                  opacity: 0,
                  y: 35,
                  scale: 0.95,
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                },
              }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -7,
                scale: 1.025,
              }}
              whileTap={{
                scale: 0.97,
              }}
              onClick={() => {
                if (portal.id === "memories") {
                  setShowHerJourney(true);
                } else if (portal.id === "birthday") {
                  setShowBirthday(true);
                } else if (portal.id === "eyes") {
                  setShowEyesAnimation(true);
                } else {
                  setActivePortal(portal.id);
                }
              }}
            >
              <div className="portal-card-shine" />

              <div className="portal-card-top">
                <span className="portal-number">
                  {portal.number}
                </span>

                <span className="portal-arrow">
                  <ArrowUpRight size={17} />
                </span>
              </div>

              <span className="portal-watermark">
                {portal.number}
              </span>

              <div className="portal-icon">
                <Icon size={22} strokeWidth={1.6} />
              </div>

              <div className="portal-card-content">
                <h2>{portal.title}</h2>
                <p>{portal.subtitle}</p>
              </div>

              <div className="portal-bottom-line" />
            </motion.button>
          );
        })}
      </motion.section>

      {/* Footer */}
      <motion.footer
        className="universe-footer"
        animate={{
          opacity: [0.55, 0.9, 0.55],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <span className="footer-heart">♡</span>
        MADE OF MEMORIES · DREAMS · LOVE
        <span className="footer-heart">♡</span>
      </motion.footer>

      {/* Portal Modal */}
      <AnimatePresence>
        {activePortal && selectedPortal && (
          <motion.div
            className="portal-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePortal(null)}
          >
            <motion.div
              className={`portal-modal portal-modal-${selectedPortal.color}`}
              initial={{
                opacity: 0,
                scale: 0.88,
                y: 30,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.94,
                y: 20,
              }}
              transition={{
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <span className="modal-flower modal-flower-one">
                ✿
              </span>

              <span className="modal-flower modal-flower-two">
                ❀
              </span>

              <button
                className="portal-modal-close"
                onClick={() => setActivePortal(null)}
                aria-label="Close"
              >
                <X size={17} />
              </button>

              <motion.div
                className="portal-modal-content"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.15,
                  duration: 0.5,
                }}
              >
                <div className="portal-modal-icon">
                  <selectedPortal.icon
                    size={24}
                    strokeWidth={1.5}
                  />
                </div>

                <p className="universe-eyebrow">
                  A LITTLE SOMETHING
                </p>

                <h2>{selectedPortal.title}</h2>

                <div className="modal-divider">
                  <span />
                  <Sparkles size={13} />
                  <span />
                </div>

                <p className="portal-modal-message">
                  {portalMessages[activePortal] ||
                    selectedPortal.subtitle}
                </p>

                <button
                  className="portal-modal-button"
                  onClick={() => setActivePortal(null)}
                >
                  <span>Back to our little world</span>
                  <span className="modal-button-heart">♡</span>
                </button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
