#!/usr/bin/env python3
"""Generate per-gym demo JSON files and demos/index.csv from jakarta-boxing-gyms-v1.md.

Usage:
    python3 tools/build_demos.py
    python3 tools/build_demos.py --source /path/to/jakarta-boxing-gyms-v1.md
"""
import argparse
import csv
import json
import re
import secrets
import string
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_SOURCE = Path("/Users/mb-gmd-rizky/Documents/personal/jakarta-boxing-gyms-v1.md")
DEMOS_DIR = REPO_ROOT / "demos"
LOGOS_DIR = DEMOS_DIR / "logos"
INDEX_CSV = DEMOS_DIR / "index.csv"
OVERRIDES_JSON = DEMOS_DIR / "overrides.json"
BASE_URL = "https://sasana-id.vercel.app"

BASE36 = string.ascii_lowercase + string.digits

DISCIPLINE_COLORS = {
    "Muay Thai": "#E11D48",
    "tinju": "#D99B16",
    "kickboxing": "#F97316",
    "bela diri": "#2563EB",
}

DISCIPLINE_HERO = {
    "Muay Thai": "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=800&q=80",
    "tinju": "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=800&q=80",
    "kickboxing": "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=800&q=80",
    "bela diri": "https://images.unsplash.com/photo-1517438322307-e67111335449?auto=format&fit=crop&w=800&q=80",
}


def short_name(name: str) -> str:
    n = re.sub(r"\s*\(.*?\)\s*", " ", name.replace("*", "")).strip() or name
    if n.isupper():
        n = " ".join(w if len(w) <= 3 else w.title() for w in n.split())
    return n


def discipline(name: str, category: str) -> str:
    s = (name + " " + category).lower()
    if "muay" in s or "muaythai" in s:
        return "Muay Thai"
    if "mma" in s or "fight" in s or "martial" in s or "self defense" in s:
        return "bela diri"
    if "kickbox" in s:
        return "kickboxing"
    if "box" in s or "tinju" in s:
        return "tinju"
    return "bela diri"


def make_monogram(name: str) -> str:
    # Split on non-alphanumeric separators so symbols like '&' or '–' are skipped
    words = [w for w in re.split(r"[^A-Za-z0-9]+", name) if w]
    if len(words) >= 2:
        return (words[0][0] + words[1][0]).upper()
    if len(words) == 1:
        w = words[0]
        # Prefer CamelCase initials (e.g. FitHome -> FH)
        caps = re.findall(r"[A-Z]", w)
        if len(caps) >= 2 and not w.isupper():
            return (caps[0] + caps[1]).upper()
        return w[:2].upper()
    return "GY"


def kebab_base(name: str, max_len: int = 44) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")
    if len(slug) > max_len:
        slug = slug[:max_len].rsplit("-", 1)[0] or slug[:max_len]
    return slug or "gym"


def random_suffix(length: int = 4) -> str:
    return "".join(secrets.choice(BASE36) for _ in range(length))


def load_existing_slugs() -> dict[int, str]:
    mapping: dict[int, str] = {}
    if not INDEX_CSV.exists():
        return mapping
    with INDEX_CSV.open("r", encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            try:
                no = int(row["no"])
                slug = (row.get("slug") or "").strip()
                if slug:
                    mapping[no] = slug
            except (KeyError, ValueError):
                continue
    return mapping


def load_overrides() -> dict[str, dict]:
    if not OVERRIDES_JSON.exists():
        return {}
    raw = json.loads(OVERRIDES_JSON.read_text(encoding="utf-8"))
    return {str(k): v for k, v in raw.items() if isinstance(v, dict)}


def find_logo(slug: str) -> str | None:
    for ext in ("svg", "png", "webp", "jpg", "jpeg"):
        candidate = LOGOS_DIR / f"{slug}.{ext}"
        if candidate.exists():
            return f"/demos/logos/{candidate.name}"
    return None


def normalize_logo_path(val: str | None) -> str | None:
    if not val:
        return None
    v = val.strip()
    if not v:
        return None
    if v.startswith(("http://", "https://", "/")):
        return v
    if v.startswith("demos/"):
        return "/" + v
    if v.startswith("logos/"):
        return "/demos/" + v
    return f"/demos/logos/{v}"


def parse_gyms(source: Path) -> list[dict]:
    gyms = []
    for line in source.read_text(encoding="utf-8").splitlines():
        if not re.match(r"^\| \d+ \|", line):
            continue
        c = [x.strip() for x in line.strip().strip("|").split("|")]
        no, raw_gym, area, cat, _rating, _wa, ig, _email, _web, addr = c
        clean_ig = "" if ig in ("–", "-", "") else ig
        sn = short_name(raw_gym)
        disc = discipline(raw_gym, cat)
        gyms.append({
            "no": int(no),
            "raw_gym": raw_gym.replace("*", "").strip(),
            "short": sn,
            "area": area,
            "category": cat,
            "discipline": disc,
            "ig": clean_ig,
            "address": "" if addr in ("–", "-") else addr,
        })
    return gyms


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate per-gym demo JSONs for Sasana.")
    parser.add_argument("--source", type=Path, default=DEFAULT_SOURCE, help="Path to gym markdown table")
    args = parser.parse_args()

    DEMOS_DIR.mkdir(parents=True, exist_ok=True)
    LOGOS_DIR.mkdir(parents=True, exist_ok=True)

    existing_slugs = load_existing_slugs()
    used_slugs = set(existing_slugs.values())
    overrides = load_overrides()
    gyms = parse_gyms(args.source)

    index_rows = []
    for g in gyms:
        no = g["no"]
        ov = overrides.get(str(no), {})

        if no in existing_slugs:
            slug = existing_slugs[no]
        else:
            base = kebab_base(g["short"])
            slug = f"{base}-{random_suffix(4)}"
            while slug in used_slugs:
                slug = f"{base}-{random_suffix(4)}"
            used_slugs.add(slug)

        name = ov.get("name") or g["short"]
        short = ov.get("short") or name
        disc = ov.get("discipline") or g["discipline"]
        monogram = ov.get("monogram") or make_monogram(short)
        color = ov.get("color") or DISCIPLINE_COLORS.get(disc, "#D99B16")
        hero = ov.get("hero") or DISCIPLINE_HERO.get(disc, DISCIPLINE_HERO["tinju"])
        logo = normalize_logo_path(ov.get("logo")) if "logo" in ov else find_logo(slug)
        ig = ov.get("ig") if "ig" in ov else g["ig"]
        address = ov.get("address") if "address" in ov else g["address"]

        payload = {
            "no": no,
            "slug": slug,
            "name": name,
            "short": short,
            "monogram": monogram,
            "color": color,
            "logo": logo,
            "hero": hero,
            "ig": ig,
            "address": address,
            "area": g["area"],
            "discipline": disc,
        }
        for extra_key in ("hours", "logoBg", "plans", "classes"):
            if extra_key in ov:
                payload[extra_key] = ov[extra_key]

        out_json = DEMOS_DIR / f"{slug}.json"
        out_json.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

        url = f"{BASE_URL}/demo/{slug}"
        index_rows.append({
            "no": no,
            "gym": short,
            "slug": slug,
            "url": url,
        })

    with INDEX_CSV.open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=["no", "gym", "slug", "url"])
        writer.writeheader()
        writer.writerows(index_rows)

    print(f"Generated {len(index_rows)} demo JSON files in {DEMOS_DIR}")
    print(f"Wrote {INDEX_CSV}")


if __name__ == "__main__":
    main()
