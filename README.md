# ai-step-documentry-vifdeo

TIJORI documentary video projects (Germany 1923, Albania 1997) built with Remotion + Ricks-clips 3D, plus the AI video toolkit below. Large media (video, audio, renders) is kept out of git.

# AI video editing toolkit

Set up and verified on 2026-12-20.

| Tool | Version | How it was installed | Verified |
|---|---|---|---|
| FFmpeg / FFprobe | 6.1.1 | already on the system (libass, loudnorm, x264/x265/VP9, AAC/MP3) | yes |
| yt-dlp (+ yt-dlp-ejs) | 2026.12.12 | `uv tool install "yt-dlp[default]"` | version check |
| Deno (yt-dlp's JS runtime for YouTube) | 2.9.9 | `npm i -g deno` | version check |
| OpenAI Whisper | latest (PyPI) | `uv tool install openai-whisper` | transcribed a test clip to SRT |
| Remotion | 4.0.550 | `npx create-video@latest --yes --hello-world remotion-project` | rendered a 1080p MP4 |
| Hyperframes | 0.10.55 | `npm i -g hyperframes` + `hyperframes init` | rendered a 1080p MP4 |
| Sound search | – | `tools/sfx.py` (Openverse + Freesound) | see below |

`~/.local/bin` must be on `PATH` for `yt-dlp` and `whisper`.

## Folders
- `remotion-project/` – React-based video compositions. `npx remotion studio` to preview, `npx remotion render <Comp> out/video.mp4` to render.
  `remotion.config.ts` points at the machine's headless Chrome when present, because Remotion's own browser download host is not reachable here.
- `hyperframes-project/` – HTML-based compositions. `npm run dev` to preview, `npm run check`, `hyperframes render -o out/video.mp4`.
- `tools/sfx.py` – search and download music and sound effects; every download is credited in `assets/audio/CREDITS.csv`.
- `assets/audio/` – downloaded audio.

## Common commands
```bash
# Captions (use --language hi for Hindi; small/medium models are far more accurate for Hindi than base)
whisper voice.mp3 --model small --language en --output_format srt --output_dir captions/

# Burn captions into a video
ffmpeg -i in.mp4 -vf "subtitles=captions/voice.srt:force_style='FontSize=18,Alignment=2,MarginV=60'" -c:a copy out.mp4

# Normalise voice to -16 LUFS
ffmpeg -i voice.wav -af loudnorm=I=-16:TP=-1.5:LRA=11 voice_norm.wav

# Download a video you have rights to use
yt-dlp -f "bv*+ba/b" -o "sources/%(title)s.%(ext)s" <URL>

# Sound effects and music
python3 tools/sfx.py search "whoosh" --kind sfx --commercial --max-seconds 5
python3 tools/sfx.py search "lofi" --kind music --commercial
python3 tools/sfx.py get openverse <id>
python3 tools/sfx.py search "door slam" --source freesound --max-seconds 5
python3 tools/sfx.py get freesound <id>
```

Use `--commercial` for monetised videos. CC-BY audio requires credit: copy the line from `assets/audio/CREDITS.csv` into your video description.

## Sound sources: one-time keys
- **Openverse**: anonymous use is heavily rate-limited. Register once (free):
  `python3 tools/sfx.py openverse-register --name my-video-tool --email you@example.com`, then click the email link.
- **Freesound**: create a free API key at https://freesound.org/apiv2/apply. In this cloud environment it is saved as a network secret for `freesound.org`; elsewhere set `FREESOUND_API_KEY`.

## Network notes (cloud environment)
Allowed for this toolkit: openaipublic.azureedge.net (Whisper models), huggingface.co, api.openverse.org,
freesound.org, cdn.freesound.org, upload.wikimedia.org, prod-1.storage.jamendo.com.
YouTube downloads also need youtube.com and its `*.googlevideo.com` video hosts, which require a wildcard rule in the environment's network settings.
