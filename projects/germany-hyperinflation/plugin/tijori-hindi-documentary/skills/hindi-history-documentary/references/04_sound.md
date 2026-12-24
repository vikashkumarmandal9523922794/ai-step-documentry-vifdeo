# 4. Sound

- Music: `scripts/music.py parts/pN/music.json parts/pN/music.wav` – original synthesized bed. JSON: total, sections [[start,end,mood]],
  hits, risers, stops. Moods: drone tense sad curious warm dark nostalgic war march machine build grief hope epic. Example: templates/EXAMPLE_music.json.
- Mix: `VO_FILE=audio/vo_final.wav SFX_DIR=studio/public/sfx python3 scripts/mix.py parts/pN/cues.json parts/pN/mix.wav`
  cues.json: {"vo":[vo_a,vo_b], "offset": seconds before VO starts in this part (P1: 6 for disclaimer), "total", "music", "music_db": -20,
  "sfx": [[t,name,gain],...]}. Example: templates/EXAMPLE_cues.json. Music is ducked under the voice; SFX sit around 30% of voice level.
- SFX library (assets/sfx): stamp, thud, impact, pop, pop_soft, whoosh, whoosh_soft, tick, type, shutter, paper, cash, coin(s), ding, chime_up/down,
  riser, slide, swish, click, buzz_wrong, shop_bell, car_horn, boing. Synth in mix.py: fire, scratch, press.
- Rules: every stamp = `stamp` (gain ≥1.2) + `thud 1.0` at the same time (ST pair). Every year on screen gets an ST. Ticks on counters/timelines,
  `type` clicks on typed text, `shutter` on archival photo reveal, whoosh only on scene cuts. Time cues to the frame the thing appears.
