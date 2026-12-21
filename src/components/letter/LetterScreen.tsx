
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Heart, Sparkles } from "lucide-react";
import "./LetterScreen.css";

interface LetterScreenProps {
  onBack: () => void;
}

const letterText = `My dearest Moumita,

On your special day, I just want to remind you how beautiful your existence is.

Some people make the world a little brighter simply by being in it. And somehow, you are one of those people.

I hope life gives you every little thing your heart has ever wished for. I hope you keep smiling, keep dreaming, and never forget how precious you are.

No matter how ordinary a day may seem, I hope you always find a reason to smile.

Happy Birthday, my favourite person.

With all my love,
Someone who wishes you happiness, always.`;

export default function LetterScreen({ onBack }: LetterScreenProps) {
  const [opened, setOpened] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    if (!showLetter) return;

    let index = 0;

    const interval = window.setInterval(() => {
      index++;

      setTypedText(letterText.slice(0, index));

      if (index >= letterText.length) {
        window.clearInterval(interval);
      }
    }, 35);

    return () => window.clearInterval(interval);
  }, [showLetter]);

  const handleOpen = () => {
    if (opened) return;

    setOpened(true);

    window.setTimeout(() => {
      setShowLetter(true);
    }, 1000);
  };

  return (
    <main className="letter-screen">
      {/* Background decorations */}
      <div className="letter-glow glow-one" />
      <div className="letter-glow glow-two" />

      <div className="letter-particles">
        {Array.from({ length: 20 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              animationDelay: `${(i % 7) * -2}s`,
              animationDuration: `${10 + (i % 8)}s`,
            }}
          >
            {i % 2 === 0 ? "♡" : "✦"}
          </span>
        ))}
      </div>

      {/* Back button */}
      <motion.button
        className="letter-back-button"
        onClick={onBack}
        whileHover={{ x: -4 }}
        whileTap={{ scale: 0.95 }}
      >
        <ArrowLeft size={17} />
        <span>Back to Universe</span>
      </motion.button>

      {/* Heading */}
      <motion.div
        className="letter-heading"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <span className="letter-heading-decoration">
          <Sparkles size={14} />
          A LITTLE PIECE OF MY HEART
          <Sparkles size={14} />
        </span>

        <h1>
          A letter for <span>you.</span>
        </h1>

        <p>Some words are meant to be read slowly.</p>
      </motion.div>

      {/* Envelope */}
      <div className="envelope-stage">
        <AnimatePresence>
          {!showLetter && (
            <motion.div
              className={`envelope-wrapper ${opened ? "envelope-opened" : ""}`}
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              {/* Letter inside envelope */}
              <motion.div
                className="envelope-paper-preview"
                animate={
                  opened
                    ? { y: -190, opacity: 1, scale: 1.02 }
                    : { y: 0, opacity: 1, scale: 1 }
                }
                transition={{
                  duration: 1.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span className="preview-heart">♡</span>
                <p>A little something for you...</p>
              </motion.div>

              {/* Envelope body */}
              <div className="envelope-body">
                <div className="envelope-left-fold" />
                <div className="envelope-right-fold" />
                <div className="envelope-bottom-fold" />
              </div>

              {/* Envelope flap */}
              <motion.div
                className="envelope-flap"
                animate={
                  opened
                    ? {
                        rotateX: 180,
                        zIndex: 0,
                      }
                    : {
                        rotateX: 0,
                        zIndex: 5,
                      }
                }
                transition={{ duration: 0.9, ease: "easeInOut" }}
              />

              {/* Name */}
              <motion.div
                className="envelope-name"
                animate={opened ? { opacity: 0, y: 15 } : { opacity: 1 }}
              >
                <span>To</span>
                <h2>Moumita</h2>
                <span className="name-heart">♡</span>
              </motion.div>

              {/* Wax seal */}
              {!opened && (
                <motion.div
                  className="envelope-seal"
                  whileHover={{ scale: 1.1, rotate: 8 }}
                >
                  ♡
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Open button */}
        {!opened && (
          <motion.button
            className="open-letter-button"
            onClick={handleOpen}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
          >
            <span>Open My Letter</span>
            <Heart size={16} fill="currentColor" />
          </motion.button>
        )}

        {/* Actual letter */}
        <AnimatePresence>
          {showLetter && (
            <motion.div
              className="actual-letter"
              initial={{
                opacity: 0,
                y: 100,
                scale: 0.8,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              transition={{
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="actual-letter-inner">
                <div className="letter-top-decoration">
                  <span>✿</span>
                  <span className="letter-date">A little letter, just for you</span>
                  <span>✿</span>
                </div>

                <div className="letter-divider">
                  <span />
                  ♡
                  <span />
                </div>

                <p className="letter-typed-text">
                  {typedText}
                  {typedText.length < letterText.length && (
                    <span className="typing-cursor">|</span>
                  )}
                </p>

                {typedText.length === letterText.length && (
                  <motion.div
                    className="letter-ending-heart"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                      opacity: 1,
                      scale: [0, 1.2, 1],
                    }}
                    transition={{ duration: 1 }}
                  >
                    <motion.span
                      animate={{
                        scale: [1, 1.15, 1],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                      }}
                    >
                      ♥
                    </motion.span>

                    <p>Made with love, just for you.</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.div
        className="letter-footer"
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        MADE WITH LOVE · SEALED WITH A HEART
      </motion.div>
    </main>
  );
}
