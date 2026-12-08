"""Build the favicon, apple icon, and Open Graph image.

public/Shiva_Thummanapalli_Resume.pdf is the original resume. This script
does not rewrite it. Do not typeset a replacement: the file is the source
of truth, and its phone number must not be copied onto site pages.
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
SERIF = "/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf"
SANS = "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"
SANS_BOLD = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"

INK = (16, 18, 15)
CREAM = (244, 241, 234)
TEAL = (158, 224, 216)
MUTED = (200, 194, 182)


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def write_icons() -> None:
    base = Image.new("RGB", (512, 512), INK)
    draw = ImageDraw.Draw(base)
    draw.rounded_rectangle((0, 0, 511, 511), radius=96, fill=INK)
    mark = font(SERIF, 220)
    draw.text((256, 270), "ST", font=mark, fill=TEAL, anchor="mm")
    base.resize((180, 180), Image.Resampling.LANCZOS).save(PUBLIC / "apple-touch-icon.png")
    base.save(
        PUBLIC / "favicon.ico",
        sizes=[(16, 16), (32, 32), (48, 48)],
    )


def write_og() -> None:
    image = Image.new("RGB", (1200, 630), INK)
    draw = ImageDraw.Draw(image)
    draw.rectangle((0, 0, 16, 630), fill=TEAL)
    draw.text((72, 140), "Shiva Thummanapalli", font=font(SERIF, 64), fill=CREAM)
    draw.text((72, 230), "Software Engineer", font=font(SANS_BOLD, 36), fill=TEAL)
    draw.text(
        (72, 290),
        "AI/ML focus: services, pipelines, and RAG",
        font=font(SANS, 28),
        fill=MUTED,
    )
    draw.text((72, 420), "0.95 Hit@5", font=font(SANS_BOLD, 32), fill=CREAM)
    draw.text((340, 420), "0.938 MRR", font=font(SANS_BOLD, 32), fill=CREAM)
    draw.text((620, 420), "25.9 to 3.5 ms", font=font(SANS_BOLD, 32), fill=CREAM)
    draw.text((72, 490), "SmartSpend retrieval and summary p95", font=font(SANS, 26), fill=MUTED)
    image.save(PUBLIC / "og.png", optimize=True)


if __name__ == "__main__":
    PUBLIC.mkdir(exist_ok=True)
    write_icons()
    write_og()
    print("wrote icons and Open Graph image")
