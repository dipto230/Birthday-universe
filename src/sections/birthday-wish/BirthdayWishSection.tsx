
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Heart,
  Sparkles,
  Stars,
  Gift,
  RotateCcw,
  Flower2,
  Wind,
} from "lucide-react";
import "./BirthdayWishSection.css";

interface BirthdayWishSectionProps {
  onBack: () => void;
}

type Stage = "countdown" | "cake" | "wish";

const flowers = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 41.3) % 100}%`,
  delay: `${(i % 8) * 1.2}s`,
  duration: `${10 + (i % 6) * 2}s`,
}));

const confetti = Array.from({ length: 65 }, (_, i) => ({
  id: i,
  left: `${(i * 37.7) % 100}%`,
  delay: `${(i % 12) * 0.12}s`,
  duration: `${3 + (i % 5) * 0.7}s`,
}));

export default function BirthdayWishSection({
  onBack,
}: BirthdayWishSectionProps) {
  const [stage, setStage] = useState<Stage>("countdown");
  const [count, setCount] = useState(3);
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  // 3-2-1 countdown
  useEffect(() => {
    if (stage !== "countdown") return;

    const timer = window.setTimeout(() => {
      if (count > 0) {
        setCount((previous) => previous - 1);
      } else {
        setStage("cake");
      }
    }, count === 0 ? 900 : 1000);

    return () => window.clearTimeout(timer);
  }, [count, stage]);

  // Wait for smoke animation before birthday reveal
  useEffect(() => {
    if (!candlesBlown) return;

    const timer = window.setTimeout(() => {
      setStage("wish");
    }, 1800);

    return () => window.clearTimeout(timer);
  }, [candlesBlown]);

  const blowCandles = () => {
    if (stage !== "cake" || candlesBlown) return;
    setCandlesBlown(true);
  };

  const restart = () => {
    setStage("countdown");
    setCount(3);
    setCandlesBlown(false);
    setShowLetter(false);
  };

  return (
    <main className="birthday-experience">
      <div className="birthday-bg" />
      <div className="birthday-grain" />

      <div className="birthday-glow glow-one" />
      <div className="birthday-glow glow-two" />
      <div className="birthday-glow glow-three" />

      {/* Floating decorations */}
      <div className="birthday-floating-elements">
        {flowers.map((flower) => (
          <span
            key={flower.id}
            style={{
              left: flower.left,
              animationDelay: flower.delay,
              animationDuration: flower.duration,
            }}
          >
            {flower.id % 3 === 0 ? "♡" : "✿"}
          </span>
        ))}
      </div>

      {/* Back */}
      <motion.button
        className="birthday-back"
        onClick={onBack}
        whileHover={{ x: -4 }}
        whileTap={{ scale: 0.95 }}
      >
        <ArrowLeft size={15} />
        Back to our universe
      </motion.button>

      <div className="birthday-top-label">
        <Flower2 size={15} />
        A LITTLE SURPRISE FOR YOU
        <Flower2 size={15} />
      </div>

      <AnimatePresence mode="wait">
        {/* COUNTDOWN */}
        {stage === "countdown" && (
          <motion.section
            key="countdown"
            className="countdown-stage"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              scale: 1.15,
              filter: "blur(12px)",
            }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              className="countdown-star"
              animate={{
                rotate: 360,
                scale: [0.9, 1.1, 0.9],
              }}
              transition={{
                rotate: {
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear",
                },
                scale: {
                  duration: 3,
                  repeat: Infinity,
                },
              }}
            >
              <Stars size={43} strokeWidth={1} />
            </motion.div>

            <p className="korean-text">
              오늘은 너의 특별한 날이야
            </p>

            <h1>
              Something magical
              <br />
              is waiting for you...
            </h1>

            <p className="countdown-description">
              A little world of love, made only for you.
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={count}
                className="countdown-number"
                initial={{
                  opacity: 0,
                  scale: 1.7,
                  rotate: -12,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.4,
                  y: -30,
                }}
                transition={{ duration: 0.65 }}
              >
                {count === 0 ? "♡" : count}
              </motion.div>
            </AnimatePresence>

            <p className="countdown-caption">
              {count === 0 ? "WITH ALL MY LOVE" : "GET READY, BEAUTIFUL"}
            </p>

            <div className="birthday-divider">
              <span />
              <Heart size={15} />
              <span />
            </div>
          </motion.section>
        )}

        {/* CAKE */}
        {stage === "cake" && (
          <motion.section
            key="cake"
            className="cake-stage"
            initial={{ opacity: 0, y: 45, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              scale: 0.85,
              filter: "blur(10px)",
            }}
            transition={{ duration: 0.9 }}
          >
            <p className="cake-eyebrow">
              TODAY IS ALL ABOUT YOU
            </p>

            <h1 className="cake-heading">
              Happy Birthday,
              <span>Moumita ♡</span>
            </h1>

            <p className="cake-subtitle">
              Another year of your beautiful existence.
              <br />
              And another reason for me to smile.
            </p>

            {/* CSS Birthday Cake */}
            <motion.div
              className="cake-scene"
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="cake-aura" />

              <span className="cake-sparkle sparkle-one">✧</span>
              <span className="cake-sparkle sparkle-two">✧</span>
              <span className="cake-sparkle sparkle-three">✧</span>

              {/* Candles */}
              <div className="cake-candles">
                {[0, 1, 2].map((candle) => (
                  <div
                    key={candle}
                    className={`cake-candle candle-${candle + 1}`}
                  >
                    <div className="candle-wick" />

                    <AnimatePresence>
                      {!candlesBlown && (
                        <motion.div
                          className="candle-flame"
                          animate={{
                            scaleY: [1, 1.18, 0.88, 1],
                            scaleX: [1, 0.9, 1.1, 1],
                            opacity: [0.85, 1, 0.9, 0.85],
                          }}
                          exit={{
                            opacity: 0,
                            scale: 0.1,
                            y: -10,
                          }}
                          transition={{
                            duration: 0.5 + candle * 0.12,
                            repeat: Infinity,
                          }}
                        />
                      )}
                    </AnimatePresence>

                    <div className="candle-body" />
                  </div>
                ))}
              </div>

              {/* Smoke */}
              <div
                className={`cake-smoke-container ${
                  candlesBlown ? "smoke-active" : ""
                }`}
              >
                <span className="cake-smoke smoke-one" />
                <span className="cake-smoke smoke-two" />
                <span className="cake-smoke smoke-three" />
              </div>

              {/* Cake tiers */}
              <div className="cake-top">
                <span className="cake-top-heart">♡</span>
                <span className="cake-top-flower">✿</span>
              </div>

              <div className="cake-upper">
                <div className="cake-upper-icing" />
                <span className="cake-decoration">♡</span>
                <span className="cake-decoration-two">✿</span>
              </div>

              <div className="cake-lower">
                <div className="cake-lower-icing" />
                <div className="cake-lower-decoration">
                  ♡ &nbsp; ✿ &nbsp; ♡
                </div>
              </div>

              <div className="cake-plate" />
            </motion.div>

            <motion.div
              className="make-a-wish-text"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              <Sparkles size={15} />
              Close your eyes and make a wish...
              <Sparkles size={15} />
            </motion.div>

            <motion.button
              className="blow-candles-button"
              onClick={blowCandles}
              disabled={candlesBlown}
              whileHover={{ scale: 1.06, y: -4 }}
              whileTap={{ scale: 0.94 }}
            >
              <Wind size={17} />
              {candlesBlown ? "Making your wish..." : "Blow the Candles"}
              <Heart size={15} />
            </motion.button>

            <p className="cake-hint">
              Make a wish, then let the magic happen ♡
            </p>
          </motion.section>
        )}

        {/* FINAL REVEAL */}
        {stage === "wish" && (
          <motion.section
            key="wish"
            className="final-wish-stage"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="birthday-confetti">
              {confetti.map((piece) => (
                <span
                  key={piece.id}
                  style={{
                    left: piece.left,
                    animationDelay: piece.delay,
                    animationDuration: piece.duration,
                  }}
                />
              ))}
            </div>

            <motion.div
              className="final-star"
              animate={{
                rotate: [0, 15, -15, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Sparkles size={42} />
            </motion.div>

            <p className="final-eyebrow">
              THE WISH HAS BEEN RELEASED ✨
            </p>

            <h1 className="final-heading">
              Happy Birthday
              <span>Moumita.</span>
            </h1>

            <motion.div
              className="final-cake-icon"
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                delay: 0.3,
                type: "spring",
                stiffness: 140,
              }}
            >
              🎂
            </motion.div>

            <p className="final-message">
              May every little dream in your heart
              <br />
              find its way into reality.
              <br />
              May happiness always find you.
            </p>

            <div className="birthday-divider">
              <span />
              <Heart size={16} />
              <span />
            </div>

            <p className="final-korean">
              언제나 행복하고 빛나길 바라
            </p>

            <AnimatePresence mode="wait">
              {!showLetter ? (
                <motion.button
                  key="open"
                  className="open-letter-button"
                  onClick={() => setShowLetter(true)}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Gift size={17} />
                  Open Your Birthday Letter
                  <Heart size={15} />
                </motion.button>
              ) : (
                <motion.article
                  key="letter"
                  className="birthday-letter"
                  initial={{ opacity: 0, y: 35, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.7 }}
                >
                  <div className="letter-top">
                    <span>♡ A LETTER FROM MY HEART ♡</span>
                    <Flower2 size={18} />
                  </div>

                  <h2>To my dearest Moumita,</h2>

                  <p>
                    I don't know if words will ever be enough
                    to describe how special you are.
                    But today, I want to try.
                  </p>

                  <p>
                    Sometimes I feel that God sends certain
                    people into our lives as little blessings.
                    People who make ordinary moments feel
                    extraordinary.
                  </p>

                  <p>
                    And somehow, you became one of the
                    most beautiful parts of my world.
                  </p>

                  <p>
                    On your birthday, I wish you endless
                    happiness, peaceful mornings, beautiful
                    adventures and all the love your heart
                    deserves.
                  </p>

                  <div className="letter-highlight">
                    If I could wish one thing for you,
                    it would be that you could see yourself
                    through my eyes, even for a moment.
                    You would understand just how special
                    you truly are.
                  </div>

                  <p>
                    Never stop smiling, never stop dreaming
                    and never forget how precious you are.
                  </p>

                  <p className="letter-ending">
                    Happy Birthday, my favourite person.
                    <br />
                    I hope life is always gentle with you. ♡
                  </p>

                  <div className="letter-signature">
                    With all my heart,
                    <br />
                    <span>Someone who is lucky to have you.</span>
                  </div>

                  <div className="letter-flower">
                    ✿ &nbsp; ♡ &nbsp; ✿
                  </div>
                </motion.article>
              )}
            </AnimatePresence>

            <div className="final-bottom">
              <p>YOU DESERVE ALL THE BEAUTY IN THIS WORLD</p>
              <span>♡ &nbsp; ✧ &nbsp; ♡</span>
            </div>

            <button
              className="birthday-restart"
              onClick={restart}
            >
              <RotateCcw size={13} />
              Relive this little surprise
            </button>
          </motion.section>
        )}
      </AnimatePresence>

      <div className="birthday-side-flower side-left">❀</div>
      <div className="birthday-side-flower side-right">✿</div>
    </main>
  );
}
