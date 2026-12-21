
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  X,
  ZoomIn,
  Flower2,
  Sparkles,
  Star,
} from "lucide-react";
import "./HerJourneySection.css";

type Photo = {
  src: string;
  title: string;
  caption: string;
};

interface HerJourneySectionProps {
  onBack: () => void;
}

const photos: Photo[] = [
  {
    src: "/images/moumita/01.png",
    title: "A Beautiful Beginning",
    caption: "Every beautiful story begins with a little light.",
  },
  {
    src: "/images/moumita/02.png",
    title: "Her Own World",
    caption: "A world that becomes brighter wherever she goes.",
  },
  {
    src: "/images/moumita/03.png",
    title: "A Little Sunshine",
    caption: "Some people carry sunshine without even knowing it.",
  },
  {
    src: "/images/moumita/04.png",
    title: "Quiet Strength",
    caption: "There is a beautiful kind of strength in her silence.",
  },
  {
    src: "/images/moumita/05.png",
    title: "Unwritten Dreams",
    caption: "Still dreaming, still growing, still becoming.",
  },
  {
    src: "/images/moumita/06.png",
    title: "Her Own Magic",
    caption: "She has a magic that words can never fully explain.",
  },
  {
    src: "/images/moumita/07.png",
    title: "Little Moments",
    caption: "The smallest moments often hold the biggest feelings.",
  },
  {
    src: "/images/moumita/08.png",
    title: "A Gentle Soul",
    caption: "A gentle heart in a world that isn't always gentle.",
  },
  {
    src: "/images/moumita/09.png",
    title: "Still Blooming",
    caption: "Even after difficult seasons, she continues to bloom.",
  },
  {
    src: "/images/moumita/10.png",
    title: "Simply Her",
    caption: "No explanation needed. Just her, beautifully herself.",
  },
  {
    src: "/images/moumita/11.png",
    title: "A Story of Her Own",
    caption: "A story written in courage, dreams, and little victories.",
  },
  {
    src: "/images/moumita/12.png",
    title: "Beyond the Storm",
    caption: "She has faced storms and still found reasons to smile.",
  },
  {
    src: "/images/moumita/13.png",
    title: "Unbreakable Spirit",
    caption: "Her strength is often hidden behind her softest smile.",
  },
  {
    src: "/images/moumita/14.png",
    title: "The Little Things",
    caption: "A collection of moments that make her who she is.",
  },
  {
    src: "/images/moumita/15.png",
    title: "A Thousand Feelings",
    caption: "Some feelings are too beautiful to put into words.",
  },
  {
    src: "/images/moumita/16.png",
    title: "Her Journey",
    caption: "Every chapter has made her a little more extraordinary.",
  },
  {
    src: "/images/moumita/17.png",
    title: "Growing Through It All",
    caption: "She keeps growing, even when the world gets difficult.",
  },
  {
    src: "/images/moumita/18.png",
    title: "A Rare Kind of Beautiful",
    caption: "Not just in the way she looks, but in the way she exists.",
  },
  {
    src: "/images/moumita/19.png",
    title: "More Than a Moment",
    caption: "A beautiful reminder of how far she has come.",
  },
  {
    src: "/images/moumita/20.png",
    title: "To Be Continued",
    caption: "Her story is still being written, and the best is yet to come.",
  },
];

const carouselPhotos = photos.slice(0, 10);

const wrapIndex = (index: number, length: number) => {
  return (index + length) % length;
};

export default function HerJourneySection({
  onBack,
}: HerJourneySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const currentPhoto = carouselPhotos[activeIndex];

  const nextCarouselImage = () => {
    setActiveIndex((previous) =>
      wrapIndex(previous + 1, carouselPhotos.length)
    );
  };

  const previousCarouselImage = () => {
    setActiveIndex((previous) =>
      wrapIndex(previous - 1, carouselPhotos.length)
    );
  };

  const nextLightboxImage = () => {
    setSelectedImage((previous) => {
      if (previous === null) return null;
      return wrapIndex(previous + 1, photos.length);
    });
  };

  const previousLightboxImage = () => {
    setSelectedImage((previous) => {
      if (previous === null) return null;
      return wrapIndex(previous - 1, photos.length);
    });
  };

  useEffect(() => {
    if (selectedImage === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }

      if (event.key === "ArrowRight") {
        setSelectedImage((previous) =>
          previous === null ? null : wrapIndex(previous + 1, photos.length)
        );
      }

      if (event.key === "ArrowLeft") {
        setSelectedImage((previous) =>
          previous === null ? null : wrapIndex(previous - 1, photos.length)
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  return (
    <section className="her-journey-section" id="her-journey">
      {/* Background decoration */}
      <div className="journey-bg-decoration journey-bg-one" />
      <div className="journey-bg-decoration journey-bg-two" />

      {/* HERO */}
      <motion.div
        className="journey-hero"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
      >
        <span className="journey-eyebrow">
          <Sparkles size={14} />
          A LITTLE WORLD OF HER
          <Sparkles size={14} />
        </span>

        <h1>
          Her <span>Journey</span>
        </h1>

        <p className="journey-hero-description">
          A little collection of moments, memories, dreams, and everything
          that makes her beautifully, unapologetically herself.
        </p>

        <div className="journey-heart-divider">
          <span />
          <Heart size={17} fill="currentColor" />
          <span />
        </div>
      </motion.div>

      {/* INTRO */}
      <motion.div
        className="journey-intro"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <Flower2 className="journey-intro-icon" size={25} />

        <h2>
          More than just <span>pretty pictures.</span>
        </h2>

        <p>
          Behind every photograph, there is a story. Behind every smile,
          there is a feeling. And behind the person everyone sees, there is
          a girl who has her own battles, dreams, and a beautiful journey
          that deserves to be celebrated.
        </p>
      </motion.div>

      {/* 3D COVERFLOW CAROUSEL */}
      <div className="journey-carousel-section">
        <div className="journey-section-heading">
          <span className="journey-small-label">A FEW OF HER MOMENTS</span>
          <h2>
            A glimpse of <span>her world</span>
          </h2>
          <p>
            Every frame holds a little piece of her story.
          </p>
        </div>

        <div className="coverflow-container">
          <div className="coverflow-stage">
            {carouselPhotos.map((photo, index) => {
              const length = carouselPhotos.length;

              let position =
                ((index - activeIndex + length / 2) % length + length) %
                  length -
                length / 2;

              const distance = Math.abs(position);
              const isActive = position === 0;
              const isVisible = distance <= 2;

              return (
                <motion.div
                  key={photo.src}
                  className={`coverflow-card ${
                    isActive ? "coverflow-card-active" : ""
                  }`}
                  initial={false}
                  animate={{
                    x: position * 230,
                    scale:
                      distance === 0
                        ? 1
                        : distance === 1
                          ? 0.78
                          : 0.58,
                    rotateY: position * -32,
                    opacity: isVisible ? (distance === 2 ? 0.55 : 1) : 0,
                    zIndex: 10 - distance,
                  }}
                  transition={{
                    duration: 0.75,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    pointerEvents: isVisible ? "auto" : "none",
                  }}
                  onClick={() => {
                    if (isActive) {
                      setSelectedImage(index);
                    } else {
                      setActiveIndex(index);
                    }
                  }}
                >
                  <div className="coverflow-image-wrap">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      draggable={false}
                      onError={(event) => {
                        event.currentTarget.style.opacity = "0";
                      }}
                    />

                    {!isActive && (
                      <div className="coverflow-side-overlay" />
                    )}

                    {isActive && (
                      <div className="coverflow-zoom-hint">
                        <ZoomIn size={18} />
                        <span>View memory</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <button
            className="coverflow-arrow coverflow-arrow-left"
            onClick={previousCarouselImage}
            aria-label="Previous image"
          >
            <ArrowLeft size={20} />
          </button>

          <button
            className="coverflow-arrow coverflow-arrow-right"
            onClick={nextCarouselImage}
            aria-label="Next image"
          >
            <ArrowRight size={20} />
          </button>
        </div>

        <div className="coverflow-caption" key={currentPhoto.src}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPhoto.src}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <span className="coverflow-photo-number">
                MEMORY {String(activeIndex + 1).padStart(2, "0")} / 10
              </span>

              <h3>{currentPhoto.title}</h3>
              <p>{currentPhoto.caption}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="coverflow-progress">
          {carouselPhotos.map((photo, index) => (
            <button
              key={photo.src}
              className={`coverflow-dot ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>

        <p className="coverflow-instruction">
          <ArrowLeft size={13} />
          Explore her memories
          <ArrowRight size={13} />
        </p>
      </div>

      {/* STRENGTH SECTION */}
      <motion.div
        className="journey-strength"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="strength-decoration">
          <Star size={18} />
          <Heart size={14} fill="currentColor" />
          <Star size={18} />
        </div>

        <span className="journey-small-label">A LITTLE REMINDER</span>

        <h2>
          She is stronger than
          <br />
          <span>she sometimes believes.</span>
        </h2>

        <p>
          Life hasn't always been easy on her. There may have been days
          when she felt lost, moments when everything seemed too heavy,
          and times when she had to find strength she didn't even know
          she had.
        </p>

        <p>
          But look at her. Still here. Still trying. Still dreaming.
          Still becoming someone even more wonderful.
        </p>

        <div className="strength-quote">
          "She survived days she thought she couldn't.
          <br />
          And that itself is something beautiful."
        </div>
      </motion.div>

      {/* ALL 20 PHOTOS - MASONRY GALLERY */}
      <div className="journey-gallery-section">
        <div className="journey-section-heading">
          <span className="journey-small-label">A COLLECTION OF HER</span>

          <h2>
            Little pieces of <span>forever</span>
          </h2>

          <p>
            Twenty moments. Countless feelings. One beautiful story.
          </p>
        </div>

        <div className="journey-masonry">
          {photos.map((photo, index) => (
            <motion.button
              type="button"
              className="journey-masonry-item"
              key={photo.src}
              onClick={() => setSelectedImage(index)}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.65,
                delay: (index % 4) * 0.06,
              }}
            >
              <div className="masonry-image-wrap">
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  draggable={false}
                />

                <div className="masonry-hover-overlay">
                  <span className="masonry-zoom-icon">
                    <ZoomIn size={20} />
                  </span>
                </div>
              </div>

              <div className="masonry-caption">
                <span className="masonry-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3>{photo.title}</h3>
                  <p>{photo.caption}</p>
                </div>

                <Heart
                  className="masonry-heart"
                  size={15}
                  fill="currentColor"
                />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* ENDING */}
      <motion.div
        className="journey-ending"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
      >
        <div className="ending-heart">
          <Heart size={24} fill="currentColor" />
        </div>

        <h2>
          Her story is <span>not finished.</span>
        </h2>

        <p>
          There are still places to see, dreams to chase, memories to
          create, and beautiful chapters waiting to unfold.
        </p>

        <p className="ending-final-line">
          May she never stop becoming the person she dreams of being.
        </p>

        <div className="journey-ending-divider">
          <span />
          <Sparkles size={16} />
          <span />
        </div>

        <small>WITH LOVE, ALWAYS.</small>
      </motion.div>

      {/* FOOTER */}
      <footer className="journey-footer">
        <Heart size={13} fill="currentColor" />
        <span>Made with love, for someone extraordinary.</span>
        <Heart size={13} fill="currentColor" />
      </footer>

      {/* FULLSCREEN LIGHTBOX */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            className="journey-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="lightbox-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image"
            >
              <X size={23} />
            </button>

            <button
              className="lightbox-arrow lightbox-arrow-left"
              onClick={(event) => {
                event.stopPropagation();
                previousLightboxImage();
              }}
              aria-label="Previous image"
            >
              <ArrowLeft size={23} />
            </button>

            <motion.div
              className="lightbox-content"
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={photos[selectedImage].src}
                alt={photos[selectedImage].title}
              />

              <div className="lightbox-caption">
                <span>
                  MEMORY {String(selectedImage + 1).padStart(2, "0")} / 20
                </span>

                <h3>{photos[selectedImage].title}</h3>
                <p>{photos[selectedImage].caption}</p>
              </div>
            </motion.div>

            <button
              className="lightbox-arrow lightbox-arrow-right"
              onClick={(event) => {
                event.stopPropagation();
                nextLightboxImage();
              }}
              aria-label="Next image"
            >
              <ArrowRight size={23} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
