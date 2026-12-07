# Sasana Per-Gym Demos

This folder holds the generated demo data (`demos/<slug>.json`) served by `/demo/<slug>`.

## Adding a real logo or brand colour for a gym

1. **Find the gym's number and slug** in `demos/index.csv` (columns: `no,gym,slug,url`).
2. **Add a logo file (optional):**
   - Save the gym's logo as `demos/logos/<slug>.png` or `demos/logos/<slug>.svg` (transparent background works best).
   - The generator automatically detects `demos/logos/<slug>.svg|png|webp|jpg` and adds it to the gym's JSON. If no file exists, the simulator falls back to the 2-letter monogram.
3. **Set brand colour or custom fields (optional):**
   - Edit `demos/overrides.json`, keyed by the gym number (`no`), for example:
     ```json
     {
       "1": {
         "color": "#DC2626",
         "logo": "/demos/logos/bangkok-muaythai-jakarta-xxxx.png"
       },
       "47": {
         "color": "#F59E0B"
       }
     }
     ```
   - Supported override keys: `color`, `logo`, `logoBg` (`"white"` or `"dark"`), `hero`, `name`, `short`, `monogram`, `ig`, `address`, `hours`, `discipline`, `plans`, `classes`.
4. **Re-run the generator:**
   ```bash
   python3 tools/build_demos.py
   ```
   Existing slugs in `demos/index.csv` are preserved automatically so links you already sent never break.

## Privacy note
- `demos/index.csv`, `demos/overrides.json`, and `demos/README.md` are listed in `.vercelignore` so they are never deployed publicly.
- `/demo/*` and `/demos/*` are blocked in `robots.txt` and serve `X-Robots-Tag: noindex, nofollow`.
