#!/usr/bin/env python3
"""
apply_avatar.py — Drop your own pencil-art full-body portrait into the 3D Sketchbook Portfolio.

Usage:
    python3 scripts/apply_avatar.py path/to/your-pencil-art.png

What it updates (preserving exact pixel sizes & transparency):
    - public/textures/corridor/avatar_anim/1.webp .. 9.webp  (1024x1024 RGBA, subtle breathing/bob loop)
    - public/textures/entrance/avatar_window.webp            (1024x1024 RGBA, peeking from bottom-right)
    - public/textures/about/awatarnachmurce.webp             (1781x890  RGBA, head-to-waist behind the cloud)
    - public/og-image.webp                                   (1200x630  RGB,  social share preview)

Optional: pass --update-favicon to replace public/favico.png with a round cropped face badge.
"""
import argparse
import math
import os
import sys
from collections import deque
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"


def remove_white_bg_flood(img: Image.Image, threshold: int = 232) -> Image.Image:
    """Border flood-fill background removal so interior whites (shirt/paper/face) stay opaque."""
    rgba = img.convert("RGBA")
    w, h = rgba.size
    px = rgba.load()
    visited = bytearray(w * h)
    q = deque()

    def is_bg(r, g, b, a):
        if a < 16:
            return True
        return r >= threshold and g >= threshold and b >= threshold and max(r, g, b) - min(r, g, b) < 28

    for x in range(w):
        for y in (0, h - 1):
            r, g, b, a = px[x, y]
            if is_bg(r, g, b, a):
                visited[y * w + x] = 1
                q.append((x, y))
    for y in range(1, h - 1):
        for x in (0, w - 1):
            r, g, b, a = px[x, y]
            if is_bg(r, g, b, a):
                visited[y * w + x] = 1
                q.append((x, y))

    while q:
        x, y = q.popleft()
        px[x, y] = (255, 255, 255, 0)
        for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= nx < w and 0 <= ny < h:
                idx = ny * w + nx
                if not visited[idx]:
                    r, g, b, a = px[nx, ny]
                    if is_bg(r, g, b, a):
                        visited[idx] = 1
                        q.append((nx, ny))

    # Soften anti-aliased edge fringe slightly by zeroing alpha on stray near-white halo pixels
    alpha = rgba.split()[3]
    edge = alpha.filter(ImageFilter.MinFilter(3))
    epx = edge.load()
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a > 0 and epx[x, y] == 0 and r > 220 and g > 220 and b > 220:
                px[x, y] = (r, g, b, int(a * 0.35))
    return rgba


def trim_to_content(rgba: Image.Image, pad: int = 8) -> Image.Image:
    bbox = rgba.getbbox()
    if not bbox:
        return rgba
    x0, y0, x1, y1 = bbox
    x0 = max(0, x0 - pad)
    y0 = max(0, y0 - pad)
    x1 = min(rgba.width, x1 + pad)
    y1 = min(rgba.height, y1 + pad)
    return rgba.crop((x0, y0, x1, y1))


def build_corridor_frames(char_rgba: Image.Image):
    out_dir = PUBLIC / "textures" / "corridor" / "avatar_anim"
    out_dir.mkdir(parents=True, exist_ok=True)
    canvas_size = 1024
    target_h = int(canvas_size * 0.94)
    scale = target_h / char_rgba.height
    base_w = max(1, int(char_rgba.width * scale))
    base_h = target_h
    resized = char_rgba.resize((base_w, base_h), Image.Resampling.LANCZOS)

    # 9-frame subtle breathing & friendly sway (ping-pong played at 20 FPS in Avatar.jsx)
    for i in range(9):
        t = (i - 4) / 4.0  # -1.0 .. +1.0
        angle = t * 2.1
        sy = 1.0 + math.cos(t * math.pi * 0.5) * 0.012
        sx = 1.0 - (sy - 1.0) * 0.4
        nw = max(1, int(base_w * sx))
        nh = max(1, int(base_h * sy))
        frame_char = resized.resize((nw, nh), Image.Resampling.LANCZOS).rotate(
            angle, resample=Image.Resampling.BICUBIC, expand=True
        )
        canvas = Image.new("RGBA", (canvas_size, canvas_size), (0, 0, 0, 0))
        x = (canvas_size - frame_char.width) // 2 + int(t * 6)
        y = canvas_size - frame_char.height - 10 - int((1 - abs(t)) * 5)
        canvas.alpha_composite(frame_char, (x, y))
        canvas.save(out_dir / f"{i + 1}.webp", "WEBP", quality=90, method=6)
    print("✓ Updated avatar_anim/1.webp..9.webp (1024x1024 RGBA)")


def build_window_avatar(char_rgba: Image.Image):
    # Upper ~60% peeking from bottom-right tilted gently like the original entrance window
    crop_h = int(char_rgba.height * 0.58)
    upper = char_rgba.crop((0, 0, char_rgba.width, crop_h))
    scale = 760 / upper.height
    upper = upper.resize((int(upper.width * scale), 760), Image.Resampling.LANCZOS)
    upper = upper.rotate(7, resample=Image.Resampling.BICUBIC, expand=True)
    canvas = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
    x = 1024 - upper.width + 65
    y = 1024 - upper.height + 28
    canvas.alpha_composite(upper, (x, y))
    canvas.save(PUBLIC / "textures" / "entrance" / "avatar_window.webp", "WEBP", quality=90, method=6)
    print("✓ Updated textures/entrance/avatar_window.webp (1024x1024 RGBA)")


def build_cloud_avatar(char_rgba: Image.Image, cloud_layer: Image.Image | None = None):
    w, h = 1781, 890
    if cloud_layer is None:
        cloud_layer = draw_fallback_cloud(w, h)

    # Head-to-waist upper crop standing centered behind the cloud
    crop_h = int(char_rgba.height * 0.50)
    upper = char_rgba.crop((0, 0, char_rgba.width, crop_h))
    target_h = 550
    upper = upper.resize((int(upper.width * (target_h / upper.height)), target_h), Image.Resampling.LANCZOS)

    canvas = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    canvas.alpha_composite(upper, ((w - upper.width) // 2, 18))
    canvas.alpha_composite(cloud_layer, (0, 0))
    canvas.save(PUBLIC / "textures" / "about" / "awatarnachmurce.webp", "WEBP", quality=90, method=6)
    print("✓ Updated textures/about/awatarnachmurce.webp (1781x890 RGBA)")


def draw_fallback_cloud(w: int, h: int) -> Image.Image:
    cloud = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(cloud)
    puffs = [
        (260, 690, 118), (430, 620, 165), (650, 560, 190),
        (890, 520, 225), (1140, 565, 195), (1355, 625, 165), (1520, 690, 118),
        (600, 695, 165), (890, 695, 190), (1180, 695, 165),
    ]
    for ox, oy, col, lw in ((5, 4, (70, 70, 70, 140), 7), (0, 0, (24, 24, 24, 255), 11)):
        for cx, cy, r in puffs:
            d.ellipse((cx - r + ox, cy - r + oy, cx + r + ox, cy + r + oy), outline=col, width=lw)
    for cx, cy, r in puffs:
        d.ellipse((cx - r + 8, cy - r + 8, cx + r - 8, cy + r - 8), fill=(247, 246, 242, 255))
    return cloud


def build_og_image(char_rgba: Image.Image):
    w, h = 1200, 630
    paper_path = PUBLIC / "textures" / "paper-texture.webp"
    if paper_path.exists():
        bg = Image.open(paper_path).convert("RGB").resize((w, h), Image.Resampling.LANCZOS)
        # Brighten slightly so ink text pops cleanly
        white = Image.new("RGB", (w, h), (250, 249, 245))
        bg = Image.blend(bg, white, 0.58)
    else:
        bg = Image.new("RGB", (w, h), (249, 248, 244))

    d = ImageDraw.Draw(bg)
    # Subtle outer sketchbook frame line
    d.rectangle((22, 22, w - 22, h - 22), outline=(205, 200, 190), width=2)

    rubik_path = PUBLIC / "fonts" / "RubikScribble-Regular.ttf"
    cabin_bold_path = PUBLIC / "fonts" / "CabinSketch-Bold.ttf"
    cabin_reg_path = PUBLIC / "fonts" / "CabinSketch-Regular.ttf"

    f_title = ImageFont.truetype(str(rubik_path), 132) if rubik_path.exists() else ImageFont.load_default()
    f_role = ImageFont.truetype(str(cabin_bold_path), 46) if cabin_bold_path.exists() else ImageFont.load_default()
    f_sub = ImageFont.truetype(str(cabin_reg_path), 30) if cabin_reg_path.exists() else ImageFont.load_default()
    f_tag = ImageFont.truetype(str(cabin_bold_path), 24) if cabin_bold_path.exists() else ImageFont.load_default()

    # Main title
    d.text((76, 128), "SATYA", font=f_title, fill=(24, 24, 24))
    d.text((80, 286), "< aspiring software developer />", font=f_role, fill=(58, 58, 58))
    d.text((82, 360), "B.Tech CSE (Cyber Security) · RGM College · JNTUA", font=f_sub, fill=(92, 92, 92))
    d.text((82, 410), "Python · Django · AI · Web Apps · 3D Sketchbook", font=f_sub, fill=(92, 92, 92))
    d.text((82, 492), "BitForBite · Eren AI · SpendWise · SmartBuyer · RaBoard · Loci AI", font=f_tag, fill=(44, 96, 118))

    # Place character on the right
    scale = 540 / char_rgba.height
    cw = max(1, int(char_rgba.width * scale))
    ch = 540
    ch_img = char_rgba.resize((cw, ch), Image.Resampling.LANCZOS)
    cx = w - cw - 82
    cy = (h - ch) // 2 + 12
    bg.paste(ch_img, (cx, cy), ch_img)

    bg.save(PUBLIC / "og-image.webp", "WEBP", quality=90, method=6)
    print("✓ Updated public/og-image.webp (1200x630 RGB)")


def build_face_favicon(char_rgba: Image.Image):
    crop_h = int(char_rgba.height * 0.36)
    head = char_rgba.crop((0, 0, char_rgba.width, crop_h))
    side = min(head.width, head.height)
    cx, cy = head.width // 2, head.height // 2
    sq = head.crop((max(0, cx - side // 2), max(0, cy - side // 2), min(head.width, cx + side // 2), min(head.height, cy + side // 2)))
    sq = sq.resize((220, 220), Image.Resampling.LANCZOS)
    out = Image.new("RGBA", (256, 256), (0, 0, 0, 0))
    d = ImageDraw.Draw(out)
    d.ellipse((6, 6, 250, 250), fill=(252, 250, 244, 255), outline=(22, 22, 22, 255), width=8)
    mask = Image.new("L", (220, 220), 0)
    ImageDraw.Draw(mask).ellipse((4, 4, 216, 216), fill=255)
    out.paste(sq, (18, 18), mask)
    out.save(PUBLIC / "favico.png", "PNG")
    print("✓ Updated public/favico.png (256x256 RGBA)")


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("image", help="Path to full-body pencil-art PNG/JPG/WEBP")
    parser.add_argument("--update-favicon", action="store_true", help="Replace favico.png with cropped face badge")
    parser.add_argument("--threshold", type=int, default=232, help="White background threshold (0-255)")
    args = parser.parse_args()

    src = Path(args.image)
    if not src.exists():
        sys.exit(f"File not found: {src}")

    raw = Image.open(src)
    rgba = remove_white_bg_flood(raw, threshold=args.threshold)
    trimmed = trim_to_content(rgba, pad=8)

    build_corridor_frames(trimmed)
    build_window_avatar(trimmed)
    build_cloud_avatar(trimmed)
    build_og_image(trimmed)
    if args.update_favicon:
        build_face_favicon(trimmed)


if __name__ == "__main__":
    main()
