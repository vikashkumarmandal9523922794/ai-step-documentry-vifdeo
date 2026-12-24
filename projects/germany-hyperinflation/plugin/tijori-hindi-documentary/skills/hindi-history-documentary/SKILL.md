---
name: hindi-history-documentary
description: Make a TIJORI-style Hindi 16:9 long-form documentary (history, economics, money stories) end to end, then its YouTube package. Covers topic research, the voiceover script, the user's own voiceover (untouched), 2D evidence-board scenes plus 3D cartoon reels, real archival photos, maps, number counters, stamps that thump, synthesized music and SFX, a glitch-proof render, a -14 LUFS master, SEO, thumbnails, Shorts cut from the long video, and upload through vidIQ. Use for "same type ki video banao", "documentary banao", "TIJORI jaisi video", a new topic for the channel, or any step of this pipeline (thumbnail, shorts, SEO, upload).
---

# TIJORI Hindi Documentary pipeline

This skill is the written-down version of a finished project ("Germany 1923 Hyperinflation", 10:40, TIJORI @tijori0).
Follow the stages in order. Each stage has a reference file with the exact commands and the mistakes already made once.
Talk to the user in simple Hinglish (Hindi in Roman or Devanagari is fine); keep on-screen text rules below.

## The user's fixed rules (never ask again, never break)
Read `references/07_user_rules_and_lessons.md` first. Short version:
1. 16:9, 1920x1080, 30 fps. Long video built in about 5 parts of ~2 minutes; show each part, combine at the end.
2. **No captions** in the long video. Only a blended **TIJORI** watermark at the top centre.
3. Disclaimer card (about 6 s) at the start: the family is fictional, events and numbers are historical.
4. Voiceover = the user's own file (ElevenLabs or recorded), **used untouched**. No trims, no speed change. The video follows the voice.
5. On-screen words: Hindi (Devanagari) for sentences; **labels, stamps and place names in English only**, spelled correctly (NEW, Hungary, LOAN, FAILED, 9 MONTHS, DAWES PLAN). Never German or other languages on stamps.
6. Numbers with **comma grouping** (200,000,000,000), never dots. Month names correct (OCT, NOV).
7. **Every year that appears** comes in as a red rubber stamp (ठप्पा) with a thump sound. Every stamp has a `thud` under it.
8. **No blinking, no flashes, no glitches.** Render with the clean pipeline and check for stale frames before delivery.
9. Real people: real archival photos with credit only. Never draw a real public figure as a cartoon; use a silhouette until a real photo is available. Ask the user for a photo if downloads fail.
10. Quality first but fast: parallel renders, never re-render what is already correct.
11. Paid tools (vidIQ credits, ElevenLabs): quote the cost and wait for "yes". Never ask for API keys in chat.

## Stages
| # | Stage | Reference |
|---|---|---|
| 1 | Topic + channel research (vidIQ if connected, web search) | `references/01_research_and_script.md` |
| 2 | Script in Hindi for the voiceover, 9-11 min, hook + fictional family + real history + simple lesson + question + next video tease | `references/01_research_and_script.md` |
| 3 | Voiceover in, timings out (silencedetect phrases, Whisper optional) | `references/02_voice_and_timing.md` |
| 4 | Build: 2D doc parts (Remotion, `templates/doc/kit.tsx`), 3D reels (ricks-clips engine if installed), archival photos, maps | `references/03_visual_build.md` |
| 5 | Sound: synthesized music bed + SFX cues + mix at VO level | `references/04_sound.md` |
| 6 | Render clean, QC, combine, master to -14 LUFS, deliver | `references/05_render_qc_deliver.md` |
| 7 | YouTube package: SEO, thumbnails, Shorts, upload | `references/06_youtube_package.md` |

## Folder layout to create for a new topic
```
projects/<topic>/
  audio/vo_final.wav          user's voiceover (untouched)
  voiceover_script.txt        the script that was recorded
  studio/                     Remotion project (copy of ricks-clips code/ or a fresh Remotion app)
    src/doc/kit.tsx grunge.ts europe.json   <- from templates/doc
    src/doc/P1.tsx ... P5.tsx               <- one composition per part (see EXAMPLE_P4_part.tsx)
    public/sfx/*.wav public/fonts/*         <- from assets/
    public/arch/*.jpg                       real archival photos
    public/pN/reel.mp4                      3D reels per part
  parts/pN/{music.json,cues.json,music.wav,mix.wav}
  tools/                      <- copy of scripts/
  deliver/{thumbnails,shorts}/
```

## Delivery checklist (all must be true)
- Every part: stale-frame scan clean (flags only on intentional stamp shakes), duration = VO end, loudness -14 LUFS integrated.
- Spellings checked on every label; years stamped with thump; no captions; watermark present.
- Final file sent to the user. If it is over the chat upload limit (about 400 MB), also make a smaller copy (`-b:v 4300k`) only for sending, and keep the master for YouTube.
- Then offer the next step: SEO -> thumbnails -> Shorts -> upload (unlisted unless the user says otherwise).
