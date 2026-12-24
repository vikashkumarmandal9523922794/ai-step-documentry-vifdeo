# 2. Voiceover and timing

- The user records/creates the VO (their ElevenLabs account or mic). If they want cleanup, a voice-edit skill may cut long silences once;
  after the user approves the edited file (`audio/vo_final.wav`), it is **frozen**: never trim, stretch or re-order it.
- Check: `ffprobe` duration, sample rate; note total length (Germany: 633.09 s).
- Phrase timings (fast, reliable): 
  `ffmpeg -i audio/vo_final.wav -af silencedetect=n=-35dB:d=0.35 -f null -` -> silence_end = phrase start.
  Use d=0.2 near cut points (Shorts, part ends). Map each script sentence to a phrase start in order.
- Whisper medium is slow on CPU; use it only for a few spans if the order is unclear.
- Part boundaries: end each part exactly at a phrase start (e.g. P1 0–139.9, P2 –297.3, P3 –422.8, P4 –532.7, P5 –633.09).
- In compositions: `V(s) = round((s - PART_START) * 30)` maps VO seconds -> frames. P1 adds the 6 s disclaimer before VO 0.
