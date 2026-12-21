import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "./MShapeCarousel.css";

const photos = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=85",
    caption: "you & me ♡",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=85",
    caption: "little moments",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=85",
    caption: "my favorite memory",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1511895426328-dc8714198bfc?auto=format&fit=crop&w=900&q=85",
    caption: "endless love",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=85",
    caption: "to be continued...",
  },
];

const positions = [
  { x: -390, y: 100, rotate: -12, scale: 0.78, opacity: 0.72 },
  { x: -195, y: -30, rotate: 8, scale: 0.92, opacity: 0.95 },
  { x: 0, y: 100, rotate: -3, scale: 1.1, opacity: 1 },
  { x: 195, y: -30, rotate: -8, scale: 0.92, opacity: 0.95 },
  { x: 390, y: 100, rotate: 12, scale: 0.78, opacity: 0.72 },
];

export default function MShapeCarousel() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => prev + 1);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="m-carousel-section">
      <div className="m-carousel-heading">
        <motion.span
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          ✦ &nbsp; A COLLECTION OF US &nbsp; ✦
        </motion.span>

        <h2>
          memories in <i>motion</i>
        </h2>

        <p>every little moment with you feels like a dream ♡</p>
      </div>

      <div className="m-carousel-stage">
        <div className="m-carousel-glow" />

        {photos.map((photo, index) => {
          const positionIndex =
            (index - (step % photos.length) + photos.length) %
            photos.length;

          const position = positions[positionIndex];

          return (
            <motion.div
              key={photo.id}
              className={`m-photo-card ${
                positionIndex === 2 ? "m-photo-center" : ""
              }`}
              animate={{
                x: position.x,
                y: position.y,
                rotate: position.rotate,
                scale: position.scale,
                opacity: position.opacity,
              }}
              transition={{
                duration: 1.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                zIndex: positionIndex === 2 ? 10 : 5,
              }}
            >
              <div className="m-photo-inner">
                <div className="m-photo-image">
                  <img src={photo.src} alt={photo.caption} />

                  <div className="m-photo-overlay" />

                  {positionIndex === 2 && (
                    <motion.div
                      className="m-center-heart"
                      animate={{
                        scale: [1, 1.18, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    >
                      ♡
                    </motion.div>
                  )}
                </div>

                <div className="m-photo-caption">
                  <span>{photo.caption}</span>
                  <span className="m-caption-heart">♥</span>
                </div>
              </div>
            </motion.div>
          );
        })}

        <div className="m-carousel-decoration m-deco-one">♡</div>
        <div className="m-carousel-decoration m-deco-two">✦</div>
        <div className="m-carousel-decoration m-deco-three">✧</div>
        <div className="m-carousel-decoration m-deco-four">♡</div>
      </div>

      <div className="m-carousel-bottom">
        <div className="m-carousel-progress">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              className={`m-progress-dot ${
                index === step % photos.length ? "active" : ""
              }`}
            />
          ))}
        </div>

        <span>our little universe · forever & always</span>
      </div>
    </section>
  );
}