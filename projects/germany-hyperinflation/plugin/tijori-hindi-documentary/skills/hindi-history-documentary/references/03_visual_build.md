# 3. Visual build

## Studio
- Remotion + React (+ @react-three/fiber for 3D). If the `ricks-clips` plugin is installed, copy its `code/` as `studio/` – it brings the 3D
  cartoon engine (characters, town/street sets, camera, render_frames.py). Otherwise create a Remotion app and use only the 2D kit.
- Copy `templates/doc/{kit.tsx,grunge.ts,europe.json}` into `studio/src/doc/`, fonts into `public/fonts`, SFX into `public/sfx`.
- One composition per part (P1..P5) registered in `src/Root.tsx`:
  `<Composition id="P4" component={P4} durationInFrames={P4_TOTAL} fps={30} width={1920} height={1080} />`
- See `templates/doc/EXAMPLE_P4_part.tsx` for the pattern: `V()`, `Seg a b` (Sequence from VO seconds), `L(a)` local frames, `Reel` (OffthreadVideo of pN/reel.mp4), `Shake ats` for stamp hits, `Watermark` (TIJORI top-centre, low opacity, blended).

## 2D kit (kit.tsx)
- `Paper` (cream paper / `dark`), `Title`, `Stamp` (rubber stamp with grunge mask, thump scale + shake; data-URI mask in grunge.ts so it never fails to load),
  `Note` (banknote, `v='1,000,000'`), `Photo` (archival photo with slow zoom, red "असली तस्वीर" tag, caption, credit), `EuropeMap` (SVG map with
  highlight + camera), `Pin`, `inn/fade/useSpr` helpers, colours `C`, fonts `HI` (Mukta), `NUM` (Oswald), `TYPE`.
- Scene ideas that worked: big number counter with tick SFX; timeline 2026→1914 with ticks; money vs bread equation; doubling bars; milk price
  in rupees day by day; typed quote of a historical figure + growing zeros; calendar page + stamp; jail bars + "5 साल" struck + "9 MONTHS" stamp;
  village of 10 people/10 rotis; balance scale; question card; next-video teaser.
- Rules: React hooks before any early return (else React error #310). Make Seg ranges contiguous (no black gap frames). Emoji may render blank in
  headless Chrome – draw objects in CSS (e.g. a roti) instead. Use `toLocaleString('en-US')` for numbers.

## 3D reels (ricks-clips engine)
- Short cartoon shots of the family (payday, angry crowd, relief, family at home). Each part has one reel `src/videos/<id>` with timeline/stage/takes.
- Bundle: `VIDEO=<id> npx remotion bundle src/index.ts --out-dir ~/bundle_x`; render `python3 src/engine/tools/render_frames.py ~/bundle_x out/frames_x a b 60`;
  `scripts/mkreel.sh out/frames_x public/pN/reel.mp4`.
- Camera must not pass through objects (remove parked cars on dolly paths). Shop signs are scenery; use English or neutral signs in new sets.

## Real archival photos
- Prefer Bundesarchiv / Wikimedia Commons (CC-BY-SA, public domain); always show credit on screen and in the description.
- Wikimedia may rate-limit (429). Wait and retry plainly; **never spoof a browser user-agent**. If it still fails, ask the user to send the photo.
- User-sent photos: enhance with `scripts/enhance_photo.py` (EDSR x4 super-resolution, light denoise, unsharp, fine grain; avoid waxy skin),
  crop out watermarks only if the credit is shown on screen instead (e.g. "Colorized: Marina Amaral").
