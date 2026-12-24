# 6. YouTube package

## SEO (long video)
- 5 titles (≤70 chars, Devanagari hook | English keyword), scored; best used: `200 अरब में सिर्फ़ 1 रोटी! | Germany Hyperinflation 1923 Story`;
  alternative matching the main thumbnail: `सरकार ज़्यादा नोट छापकर सबको अमीर क्यों नहीं करती? | Germany 1923`.
- Description: first 150 chars = hook + keyword; 120–200 word summary; chapters computed from scene times (final time = VO + 6 s disclaimer);
  sources; disclaimer (fictional family, educational, photo credits); subscribe link `https://www.youtube.com/@tijori0?sub_confirmation=1`; 3–5 hashtags.
- 15–20 tags < 500 chars (English, Roman Hinglish, Devanagari). Pin comment = an opinion question from the script.
- Count limits with code (title chars, description bytes < 5000, tags < 500).

## Thumbnails (1280x720) – what the user liked
Build as HTML and screenshot with Playwright (`templates/thumbnail/shot.js`, `base.css` with Mukta/Oswald; always `<meta charset=utf-8>`).
Final approved style (`templates/thumbnail/thumb_jail_map_notes.html`):
- Left: real photo of the key person, background removed (`scripts/cutout.py`), behind a **proper jail**: round chrome bars placed so the face is
  clear, top/middle/bottom riveted bands, lock plate, brick pillar on the right edge, dark cell.
- Right background: Europe map, **Germany in a distinct dark colour with glowing outline** + label, **every other country a different colour**
  (so yellow text does not merge with the map).
- Headline: "सरकार ज़्यादा नोट / क्यों नहीं छापती?" (white + yellow line), "GERMANY INFLATION", **1923 in strong glowing red**,
  yellow pill "200 अरब = 1 रोटी", **3–5 real banknote photos stacked like a bundle** (user-supplied scans, EDSR-upscaled).
- Keep it uncluttered; check at 320x180 that face, year and headline read. Reference look: dark documentary (Johnny-Harris-like) with glow.
- Do not change the thumbnail on YouTube without asking.

## Shorts (from the long video, no new render)
- Pick 3–4 self-contained moments of 30–55 s; start/end inside VO pauses (silencedetect d=0.2) using final-video time.
- Overlay PNG (headline top, red "▶ पूरी कहानी: TIJORI" pill) from `templates/shorts/ov.js`, then `scripts/make_short.sh`.
- No captions (same rule). Cover = a frame second chosen in the YouTube app. Each Short: title with #shorts, description, 5 hashtags, tags,
  pin comment, and **Related video = the long video**. Release: teaser a day before, then every 2 days at 6 PM IST.
- Shorts do not penalise long videos; off-topic Shorts attract the wrong subscribers. Keep them on-topic and watch Analytics after 2 weeks.

## Upload through vidIQ (if connected)
1. `vidiq_social_account_list` (YOUTUBE) → platformAccountId.
2. Import the master: `vidiq_video_upload` with `localFile` (path, sizeBytes, video/mp4) → run the returned shell command → call again with uploadId until `ready`.
3. Thumbnail: `vidiq_upload_image` (no image → uploadUrl → `curl -X PUT --data-binary @file` → call with transferId). The sandbox may need
   host `mcp.vidiq.com` allowed (environment network setting; the user approves a card).
4. `vidiq_social_post_draft_create`: title, description text, tags, categoryId 27 (Education), privacyStatus **asked from the user**
   (this user chose `unlisted`), thumbnailImageId. Show the draft, wait for explicit yes, then `vidiq_social_post_publish` and poll
   `vidiq_social_post_status` for the URL. Free plan: 3 YouTube uploads/day via vidIQ.
