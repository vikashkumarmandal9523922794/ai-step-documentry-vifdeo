# 7. User rules and lessons learned (read first)

## Preferences given by the user
- No captions/subtitles in the long video; blended TIJORI watermark at top. 16:9. Disclaimer at start.
- Only the user's final VO, untouched. Best quality, but fast.
- Stamps must look like real ठप्पा (rubber stamp texture), arrive with a thump + slight shake, never vanish.
- Opening counter must be clearly visible. Timelines (e.g. 2026→1914) shown with tick SFX. Money-vs-bread shown visually.
- Numbers: commas, no repeated dots. Months spelled right (OCT not OKT). JAN 1923 etc. stamped with thump.
- Quotes of historical people: type the words on screen while the number/zeros grow beside them.
- **No blinking anywhere** in the final render.
- **English only** on stamps/labels (no German: NEU→NEW, Ungarn→Hungary, KREDIT→LOAN, GESCHEITERT→FAILED, 9 महीने stamp→9 MONTHS).
- Real person = real photo (user can supply); enhance it before use.
- Thumbnail feedback rounds: less clutter; key question as headline; person in a well-made jail; map with Germany in its own colour and
  other countries in different colours; 1923 red glowing; 200 अरब = 1 रोटी; several real notes stacked.
- Upload privacy: ask; this user chose unlisted. Always show the draft and wait for "yes".

## Mistakes already made – do not repeat
- Re-using old frames: clean_render skips existing files → always delete the frames dir for a full re-render.
- Multi-tab concurrency in one browser → stale/foreign frames. Use separate single-tab browsers.
- Hooks after early return → React #310 crash.
- Regex replacing dots with commas broke decimals (0.012 → 0,012) in code. Change only display strings.
- Gaps between Seg ranges → black frames. Make them contiguous.
- Emoji (🫓) render blank → CSS drawings.
- Balance scale tilted the wrong way → check sign and clamp angle.
- Camera dolly through parked car in 3D → clear the path.
- Over-denoised photo looked waxy → mild denoise + grain.
- Hindi text garbled in HTML screenshots → `<meta charset=utf-8>`.
- Chat upload limit (~400 MB) → send a compressed copy, keep master.
- Long ffmpeg jobs killed at background time limit → set a long timeout.
- Spoofing a browser UA to bypass rate limits is not allowed.

## Rules added for video 2 (Albania 1997) and every later video
- **Script:** always write TWO hooks (Hook 1 / Hook 2); the body stays the same. The hook opens on suspense and keeps the core reveal back for the first ~30 s.
- **Before the hook:** explain in 2–3 lines what happened, the timeline order, the India connection and how the video will be built.
- **Length:** flexible, 9–12 min. Clarity matters more than hitting 10:00.
- **India angle:** every world topic gets a real India connection with sourced numbers. That is the channel's edge.
- **Real footage:** use real clips where possible, but only public domain, CC-BY or licensed ones. YouTube CC filter, Wikimedia Commons and user-supplied clips are fine. Never rip copyrighted news or agency footage.
- **Frames:** every photo, newspaper and video clip sits inside a visible border/frame.
- **Background:** use a good textured or real-photo background, never a flat one.
- **Disclaimer:** short, one or two lines, about 4 s. Much shorter than in video 1.
- **Animation:** make it more realistic than video 1's cartoon look. Show natural hand and leg movement and crowd/protest motion, or use the original real footage instead.
- **VO copy for TTS:** the user generates the whole voice in ONE pass, and paid credits are spent per character. When giving the script for voice, paste it in chat as ONE plain block with NO headings (no HOOK/PART 1…), NO stage directions ("(1 सेकंड रुकें)", [VISUAL]) and NO notes. Only the spoken words. Use "…" for pauses.

## Pacing lessons from a reference video (1971 surrender doc, 2M views, analysed Dec 2026)
- Cold open = a "trailer": 4-6 of the most shocking lines from LATER in the video, each 3-6 s, with a visual + music sting, then the core question, then "शुरू से शुरू करते हैं". These lines can be cut from our own VO (no new TTS credits).
- Narration-free breathers: about every 1.5-2.5 min, usually 2-5 s (real footage / reconstruction + ambient SFX + music swell). 10-13 s only for a big emotional moment. Do NOT pause after every sentence.
- Pauses are added in the edit, between sentences of the existing VO; the words themselves stay untouched.
- Music: low tension drone under narration, rises on turning points, hard cut to silence right after a big reveal or explosion SFX.
- Visuals: white/polaroid borders on photos and clippings, red highlight on key words, "DECLASSIFIED"-style stamps, maps with dashed movement lines, paper-tear transitions.
- Script devices for future scripts: open loops ("इस नाम को याद रखना…") paid off later, callbacks to a place/line from earlier, and numbers turned into comparisons.
