# tijori-hindi-documentary (Claude Code plugin)

TIJORI-style Hindi 16:9 documentary pipeline, packaged from the finished "Germany 1923 Hyperinflation" video.

## Install in another Claude Code session
1. Copy this folder (or unzip `tijori-hindi-documentary.zip`) into the new project, e.g. `./plugins/tijori-hindi-documentary`.
2. Either add it as a local plugin (`/plugin` → add marketplace/folder), **or** simply copy
   `skills/hindi-history-documentary` into `.claude/skills/` and `commands/*` into `.claude/commands/` of the project.
3. Tools needed: ffmpeg (+ffprobe), Node + Remotion (Chromium/Playwright), Python 3 with numpy, scipy, soundfile, pillow,
   opencv-contrib-python-headless<5 (EDSR upscale; model: https://raw.githubusercontent.com/Saafke/EDSR_Tensorflow/master/models/EDSR_x4.pb),
   rembg[cpu] (background removal). Optional: ricks-clips plugin (3D cartoon engine), vidIQ connector (SEO + upload), ElevenLabs (voice).
4. Env vars for scripts: `FFMPEG` (default `ffmpeg`), `CHROME` (optional browser path), `VO_FILE`, `SFX_DIR`.

## Commands
- `/new-documentary <topic>` – research + script
- `/build-documentary <vo_final.wav>` – parts, sound, render, master
- `/doc-thumbnail <question>` – thumbnails in the approved style
- `/doc-shorts-seo <final.mp4>` – Shorts + full SEO + upload offer

## Contents
- `skills/hindi-history-documentary/SKILL.md` – the workflow and fixed user rules
- `references/01–07` – detailed steps, commands, lessons
- `scripts/` – clean_render.py, stale.py, combine.sh, finish.sh, mkreel.sh, music.py, mix.py, make_short.sh, enhance_photo.py, cutout.py, glitch.py, splice.py
- `templates/doc/` – kit.tsx (Paper, Stamp, Note, Photo, EuropeMap, Pin…), grunge.ts, europe.json, two example part files
- `templates/thumbnail/` – base.css, shot.js, approved thumbnail HTML (expects hit_cut.png, r1000.png, r5000.png next to it – replace with your images)
- `templates/shorts/` – headline overlay generator
- `assets/` – SFX library and fonts (Mukta, Oswald, Special Elite)
