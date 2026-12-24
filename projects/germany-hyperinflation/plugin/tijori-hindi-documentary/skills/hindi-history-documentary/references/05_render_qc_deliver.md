# 5. Render, QC, deliver

1. Bundle once: `npx remotion bundle src/index.ts --out-dir ~/bundle_final`.
2. Render each part with the clean renderer (fresh frames dir!):
   `rm -rf ~/pN_frames ~/pN_frames_tmp*; FFMPEG=ffmpeg python3 tools/clean_render.py ~/bundle_final PN <total_frames> ~/pN_frames out/pN_video.mp4 4`
   - It runs N separate single-tab browsers (multi-tab capture in one browser grabbed other tabs' frames = vanishing stamps / "blinking").
   - It detects Chrome's tiled-frame bug and re-renders bad frames as stills; encodes crf 17.
   - It skips frames that already exist → after a code change delete only the affected frame range, rebundle, rerun (fast partial re-render).
3. QC: `python3 tools/stale.py ~/pN_frames <total>` – look at every flagged frame with its neighbours (contact sheet). Stamp-shake frames and
   counters are fine; a frame from another scene is not → delete it and rerun clean_render.
4. Spell-check every on-screen label (English, correct), every year is a stamp, numbers have commas.
5. Combine: `tools/combine.sh FINAL.mp4 "out/p1_video.mp4:parts/p1/mix.wav:145.9" "out/p2_video.mp4:parts/p2/mix.wav:157.4" ...`
   (duration = part VO end incl. disclaimer). It runs finish.sh → two-pass loudnorm -14 LUFS, AAC 320k.
6. Verify: duration = 6 s + VO length (+ outro), `ebur128` integrated -14.0 LUFS, 1920x1080 30 fps.
7. Send to the user. Chat upload limit ~400 MB → make a send-copy: `ffmpeg -i FINAL.mp4 -c:v libx264 -preset medium -b:v 4300k -maxrate 7000k -bufsize 10000k -c:a copy -movflags +faststart FINAL_upload.mp4`.
   Long encodes: run in background with a long timeout and poll.
