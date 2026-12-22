
import { motion } from "framer-motion";
import { Sparkles, ArrowDown, ArrowLeft } from "lucide-react";
import "./EyesAnimation.css";

type EyesAnimationProps = {
  onBack: () => void;
};

export default function EyesAnimation({ onBack }: EyesAnimationProps) {
  return (
    <section className="eyes-section">
      <div className="eyes-stars" />

      <motion.button
        className="eyes-back-button"
        onClick={onBack}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        <ArrowLeft size={18} />
        <span>Back</span>
      </motion.button>

      <motion.div
        className="eyes-content"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        <motion.div
          className="eyes-badge"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Sparkles size={14} />
          <span>A LITTLE PIECE OF MAGIC</span>
          <Sparkles size={14} />
        </motion.div>

        <h2 className="eyes-title">
          Her Eyes <span>✦</span>
        </h2>

        <p className="eyes-description">
          Some eyes hold a universe of their own.
          <br />
          Here's a little surprise just for you.
        </p>

        <motion.div
          className="eyes-video-container"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <div className="eyes-top-label">
            <span className="live-dot" />
            A MOMENT OF MAGIC
          </div>

          <video
            className="eyes-video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            <source
              src="/videos/moumita-eyes.mp4"
              type="video/mp4"
            />
            Your browser does not support video.
          </video>

          <div className="eyes-overlay" />

          <div className="eyes-corner top-left" />
          <div className="eyes-corner top-right" />
          <div className="eyes-corner bottom-left" />
          <div className="eyes-corner bottom-right" />
        </motion.div>

        <motion.div
          className="eyes-message"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 1 }}
        >
          <span className="message-line" />
          <p>
            And yours has its own kind of magic.
          </p>
          <span className="message-line" />
        </motion.div>

        <motion.div
          className="eyes-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7 }}
        >
          <Sparkles size={16} />
          <span>Keep shining, Moumita!</span>
          <Sparkles size={16} />
        </motion.div>

        <p className="eyes-birthday">
          HAPPY BIRTHDAY ✨
        </p>

        <motion.div
          className="eyes-scroll"
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          <ArrowDown size={17} />
        </motion.div>
      </motion.div>
    </section>
  );
}
