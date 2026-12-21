
import "./OurStory.css";

interface OurStoryProps {
  onBack: () => void;
}

export default function OurStory({}: OurStoryProps) {
  return (
    <main className="korean-eyes-page">
      <div className="korean-eyes">

        {/* Left Eye */}
        <div className="eye-unit left-eye">
          <div className="eyebrow" />

          <div className="eye-shape">
            <div className="eye-sclera">
              <div className="iris">
                <div className="iris-texture" />
                <div className="pupil" />
                <div className="reflection reflection-one" />
                <div className="reflection reflection-two" />
              </div>
            </div>
            <div className="upper-lid" />
            <div className="lower-lid" />
            <div className="upper-lashes" />
          </div>

          <div className="under-eye" />
        </div>

        {/* Right Eye */}
        <div className="eye-unit right-eye">
          <div className="eyebrow" />

          <div className="eye-shape">
            <div className="eye-sclera">
              <div className="iris">
                <div className="iris-texture" />
                <div className="pupil" />
                <div className="reflection reflection-one" />
                <div className="reflection reflection-two" />
              </div>
            </div>
            <div className="upper-lid" />
            <div className="lower-lid" />
            <div className="upper-lashes" />
          </div>

          <div className="under-eye" />
        </div>

      </div>
    </main>
  );
}
