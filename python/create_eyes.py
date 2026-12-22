
from pathlib import Path
import cv2
import numpy as np
import imageio.v2 as imageio
from PIL import Image, ImageDraw, ImageFont

# -----------------------------
# PROJECT PATHS
# -----------------------------
ROOT = Path(__file__).resolve().parent.parent

INPUT_IMAGE = ROOT / "public" / "images" / "moumita-eyes.png"
OUTPUT_VIDEO = ROOT / "public" / "videos" / "moumita-eyes.mp4"

# -----------------------------
# VIDEO SETTINGS
# -----------------------------
WIDTH = 900
HEIGHT = 380
FPS = 24
DURATION = 18

TOTAL_FRAMES = FPS * DURATION

# LED dot settings
DOT_GAP = 5
DOT_RADIUS = 2

# -----------------------------
# COLORS
# -----------------------------
BLACK = (4, 7, 18)
CYAN = (190, 245, 255)
WHITE = (245, 250, 255)
SOFT_BLUE = (100, 190, 255)


# -----------------------------
# FONT
# -----------------------------
def load_font(size):
    possible_fonts = [
        "C:/Windows/Fonts/georgia.ttf",
        "C:/Windows/Fonts/arial.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]

    for font_path in possible_fonts:
        if Path(font_path).exists():
            return ImageFont.truetype(font_path, size)

    return ImageFont.load_default()


TITLE_FONT = load_font(35)
SUBTITLE_FONT = load_font(24)


# -----------------------------
# TEXT RENDERING
# -----------------------------
def draw_centered_text(frame, text, font, y, opacity=1.0):
    image = Image.fromarray(frame)
    draw = ImageDraw.Draw(image)

    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]

    x = (WIDTH - text_width) // 2

    overlay = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    overlay_draw = ImageDraw.Draw(overlay)

    alpha = int(255 * np.clip(opacity, 0, 1))

    overlay_draw.text(
        (x, y),
        text,
        font=font,
        fill=(235, 248, 255, alpha),
        stroke_width=1,
        stroke_fill=(90, 160, 210, alpha),
    )

    image = Image.alpha_composite(image.convert("RGBA"), overlay)
    return np.array(image.convert("RGB"))


# -----------------------------
# LOAD AND PROCESS EYES IMAGE
# -----------------------------
def prepare_image():
    if not INPUT_IMAGE.exists():
        raise FileNotFoundError(
            f"Image not found: {INPUT_IMAGE}\n"
            "Place Moumita's eyes photo at public/images/moumita-eyes.png"
        )

    image = cv2.imread(str(INPUT_IMAGE))

    if image is None:
        raise ValueError("Could not read the input image.")

    image = cv2.resize(
        image,
        (WIDTH, HEIGHT),
        interpolation=cv2.INTER_AREA,
    )

    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

    clahe = cv2.createCLAHE(
        clipLimit=2.5,
        tileGridSize=(8, 8),
    )

    gray = clahe.apply(gray)
    gray = cv2.bilateralFilter(gray, 7, 50, 50)

    gray = cv2.convertScaleAbs(
        gray,
        alpha=1.5,
        beta=-20,
    )

    return gray


# -----------------------------
# CREATE LED DOT IMAGE
# -----------------------------
def create_dot_data(gray):
    dots = []

    for y in range(DOT_GAP // 2, HEIGHT, DOT_GAP):
        for x in range(DOT_GAP // 2, WIDTH, DOT_GAP):
            brightness = int(gray[y, x])

            if brightness > 20:
                dots.append((x, y, brightness))

    return dots


# -----------------------------
# RENDER LED EYES
# -----------------------------
def render_eyes(dots, progress, scanner_position, time):
    frame = np.zeros((HEIGHT, WIDTH, 3), dtype=np.uint8)

    # Dark background
    frame[:] = BLACK

    # Reveal dots from left to right
    for x, y, brightness in dots:
        normalized_x = x / WIDTH

        if normalized_x > progress:
            continue

        reveal_strength = np.clip(
            (progress - normalized_x) * 5,
            0.25,
            1.0,
        )

        # Soft breathing effect
        breathing = 0.85 + 0.15 * np.sin(time * 2.5)

        intensity = brightness / 255
        glow = intensity * reveal_strength * breathing

        color = (
            int(CYAN[0] * glow),
            int(CYAN[1] * glow),
            int(CYAN[2] * glow),
        )

        cv2.circle(
            frame,
            (x, y),
            DOT_RADIUS,
            color,
            -1,
            cv2.LINE_AA,
        )

    # Glow layer
    glow_layer = cv2.GaussianBlur(frame, (0, 0), 8)
    frame = cv2.addWeighted(frame, 1.0, glow_layer, 0.7, 0)

    # Scanner beam
    if scanner_position >= 0:
        scanner_x = int(scanner_position * WIDTH)

        cv2.line(
            frame,
            (scanner_x, 0),
            (scanner_x, HEIGHT),
            SOFT_BLUE,
            2,
        )

        scanner_glow = cv2.GaussianBlur(frame, (0, 0), 15)
        frame = cv2.addWeighted(frame, 1.0, scanner_glow, 0.35, 0)

    # Subtle scanlines
    for y in range(0, HEIGHT, 4):
        frame[y:y + 1] = (
            frame[y:y + 1] * 0.85
        ).astype(np.uint8)

    return frame


# -----------------------------
# MAIN ANIMATION
# -----------------------------
def main():
    print("Preparing Moumita's eyes...")

    gray = prepare_image()
    dots = create_dot_data(gray)

    OUTPUT_VIDEO.parent.mkdir(parents=True, exist_ok=True)

    print("Creating birthday reveal animation...")

    with imageio.get_writer(
        str(OUTPUT_VIDEO),
        fps=FPS,
        codec="libx264",
        quality=8,
        macro_block_size=1,
    ) as writer:

        for frame_number in range(TOTAL_FRAMES):
            time = frame_number / FPS

            # -------------------------
            # SCENE 1: OPENING MESSAGE
            # 0 - 3 seconds
            # -------------------------
            if time < 3:
                frame = np.zeros(
                    (HEIGHT, WIDTH, 3),
                    dtype=np.uint8,
                )
                frame[:] = BLACK

                fade = min(time / 1.2, 1.0)

                frame = draw_centered_text(
                    frame,
                    "Ever seen a little universe",
                    TITLE_FONT,
                    145,
                    fade,
                )

                frame = draw_centered_text(
                    frame,
                    "in someone's eyes?",
                    TITLE_FONT,
                    190,
                    fade,
                )

            # -------------------------
            # SCENE 2: TRANSITION
            # 3 - 5 seconds
            # -------------------------
            elif time < 5:
                progress = (time - 3) / 2
                frame = np.zeros(
                    (HEIGHT, WIDTH, 3),
                    dtype=np.uint8,
                )
                frame[:] = BLACK

                text_opacity = 1 - progress

                frame = draw_centered_text(
                    frame,
                    "A little surprise is waiting...",
                    SUBTITLE_FONT,
                    175,
                    text_opacity,
                )

            # -------------------------
            # SCENE 3: LED REVEAL
            # 5 - 13 seconds
            # -------------------------
            elif time < 13:
                reveal_time = (time - 5) / 8

                # Smooth reveal animation
                progress = reveal_time * reveal_time * (
                    3 - 2 * reveal_time
                )

                frame = render_eyes(
                    dots,
                    progress,
                    progress,
                    time,
                )

            # -------------------------
            # SCENE 4: EYES FULL REVEAL
            # 13 - 15 seconds
            # -------------------------
            elif time < 15:
                frame = render_eyes(
                    dots,
                    1.0,
                    -1,
                    time,
                )

            # -------------------------
            # SCENE 5: FINAL MESSAGE
            # 15 - 18 seconds
            # -------------------------
            else:
                frame = np.zeros(
                    (HEIGHT, WIDTH, 3),
                    dtype=np.uint8,
                )
                frame[:] = BLACK

                fade = min((time - 15) / 0.8, 1.0)

                frame = draw_centered_text(
                    frame,
                    "And yours has its own kind of magic.",
                    SUBTITLE_FONT,
                    135,
                    fade,
                )

                frame = draw_centered_text(
                    frame,
                    "Keep shining, Moumita!",
                    TITLE_FONT,
                    190,
                    fade,
                )

                frame = draw_centered_text(
                    frame,
                    "Happy Birthday! ✨",
                    SUBTITLE_FONT,
                    245,
                    fade,
                )

            writer.append_data(
                cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            )

            if frame_number % 48 == 0:
                print(
                    f"Rendering: {frame_number / TOTAL_FRAMES * 100:.0f}%"
                )

    print("\nDone! Your video is ready:")
    print(OUTPUT_VIDEO)


if __name__ == "__main__":
    main()
