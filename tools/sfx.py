#!/usr/bin/env python3
"""Search and download sound effects and music for video edits.

Sources
  openverse  Openverse audio API (Creative Commons / public domain music and SFX).
             Works anonymously at a low rate limit; for full access register once (free):
               sfx.py openverse-register --name "my-video-tool" --email you@example.com
             then click the link Openverse emails you. Credentials go to ~/.config/openverse.json.
  freesound  Freesound.org API v2 (largest free SFX library). Needs a free API key:
             https://freesound.org/apiv2/apply  -> set FREESOUND_API_KEY, or let the network proxy inject it.

Examples
  sfx.py search "whoosh" --source openverse --kind sfx
  sfx.py search "cinematic tension" --source openverse --kind music --commercial
  sfx.py search "door slam" --source freesound --max-seconds 5
  sfx.py get openverse <id>          # downloads into ../assets/audio and appends ../assets/audio/CREDITS.csv
  sfx.py get freesound <id>

Every download is logged with title, author, license and source page in CREDITS.csv,
so attribution (required by CC-BY licenses) is ready for your video description.
"""
import argparse, csv, json, os, re, sys, urllib.parse, urllib.request, urllib.error
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "audio"
UA = "ai-video-editor-sfx/1.0"
OPENVERSE = "https://api.openverse.org/v1"
FREESOUND = "https://freesound.org/apiv2"


def http_json(url, headers=None):
    req = urllib.request.Request(url, headers={"User-Agent": UA, **(headers or {})})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code} from {url.split('?')[0]}: {e.read()[:300].decode(errors='replace')}")
    except urllib.error.URLError as e:
        sys.exit(f"Cannot reach {urllib.parse.urlparse(url).hostname}: {e.reason}")


def download(url, dest, headers=None):
    req = urllib.request.Request(url, headers={"User-Agent": UA, **(headers or {})})
    with urllib.request.urlopen(req, timeout=120) as r, open(dest, "wb") as f:
        while chunk := r.read(1 << 16):
            f.write(chunk)


OV_CRED = Path.home() / ".config" / "openverse.json"
OV_TOKEN = Path.home() / ".cache" / "openverse_token.json"


def ov_headers():
    """Bearer token from registered client credentials (env vars or ~/.config/openverse.json), cached until expiry."""
    import time
    cid, sec = os.environ.get("OPENVERSE_CLIENT_ID"), os.environ.get("OPENVERSE_CLIENT_SECRET")
    if not cid and OV_CRED.exists():
        c = json.loads(OV_CRED.read_text()); cid, sec = c.get("client_id"), c.get("client_secret")
    if not cid:
        return {}
    if OV_TOKEN.exists():
        t = json.loads(OV_TOKEN.read_text())
        if t.get("client_id") == cid and t.get("expires_at", 0) > time.time() + 60:
            return {"Authorization": f"Bearer {t['access_token']}"}
    body = urllib.parse.urlencode({"client_id": cid, "client_secret": sec, "grant_type": "client_credentials"}).encode()
    req = urllib.request.Request(f"{OPENVERSE}/auth_tokens/token/", data=body, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            t = json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f"Openverse token request failed (HTTP {e.code}). Did you click the verification email? {e.read()[:200].decode(errors='replace')}")
    OV_TOKEN.parent.mkdir(parents=True, exist_ok=True)
    OV_TOKEN.write_text(json.dumps({"client_id": cid, "access_token": t["access_token"], "expires_at": time.time() + t.get("expires_in", 3600)}))
    OV_TOKEN.chmod(0o600)
    return {"Authorization": f"Bearer {t['access_token']}"}


def ov_register(a):
    body = json.dumps({"name": a.name, "description": a.description, "email": a.email}).encode()
    req = urllib.request.Request(f"{OPENVERSE}/auth_tokens/register/", data=body,
                                 headers={"User-Agent": UA, "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            c = json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f"Registration failed (HTTP {e.code}): {e.read()[:300].decode(errors='replace')}")
    OV_CRED.parent.mkdir(parents=True, exist_ok=True)
    OV_CRED.write_text(json.dumps({"client_id": c["client_id"], "client_secret": c["client_secret"], "name": c.get("name")}))
    OV_CRED.chmod(0o600)
    print(f"Registered. Credentials saved to {OV_CRED}.\nOpenverse sent a verification link to {a.email}: click it, then searches use your own rate limit.")


def fs_headers():
    key = os.environ.get("FREESOUND_API_KEY")
    return {"Authorization": f"Token {key}"} if key else {}


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:50] or "audio"


def credit(row):
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / "CREDITS.csv"
    new = not path.exists()
    with open(path, "a", newline="") as f:
        w = csv.DictWriter(f, fieldnames=["file", "title", "author", "license", "source", "page", "downloaded"])
        if new:
            w.writeheader()
        w.writerow({**row, "downloaded": date.today().isoformat()})


# ---------- Openverse ----------
def ov_search(a):
    p = {"q": a.query, "page_size": a.limit}
    if a.kind == "sfx":
        p["category"] = "sound_effect"
    elif a.kind == "music":
        p["category"] = "music"
    if a.commercial:
        p["license_type"] = "commercial"
    if a.max_seconds:
        p["length"] = "shortest" if a.max_seconds <= 30 else "short"
    data = http_json(f"{OPENVERSE}/audio/?{urllib.parse.urlencode(p)}", ov_headers())
    rows = []
    for r in data.get("results", []):
        secs = (r.get("duration") or 0) / 1000
        if a.max_seconds and secs > a.max_seconds:
            continue
        rows.append((r["id"], r.get("title") or "?", r.get("creator") or "?", secs,
                     f"{r.get('license','').upper()} {r.get('license_version') or ''}".strip(), r.get("source")))
    return rows


def ov_get(id_):
    r = http_json(f"{OPENVERSE}/audio/{id_}/", ov_headers())
    ext = r.get("filetype") or Path(urllib.parse.urlparse(r["url"]).path).suffix.lstrip(".") or "mp3"
    dest = OUT / f"ov_{slug(r.get('title') or id_)}_{id_[:8]}.{ext}"
    OUT.mkdir(parents=True, exist_ok=True)
    download(r["url"], dest)
    credit({"file": dest.name, "title": r.get("title"), "author": r.get("creator"),
            "license": f"{r.get('license','').upper()} {r.get('license_version') or ''}".strip(),
            "source": f"Openverse/{r.get('source')}", "page": r.get("foreign_landing_url")})
    return dest


# ---------- Freesound ----------
def fs_search(a):
    p = {"query": a.query, "page_size": a.limit,
         "fields": "id,name,username,duration,license,previews,url"}
    filt = []
    if a.max_seconds:
        filt.append(f"duration:[0 TO {a.max_seconds}]")
    if a.commercial:
        filt.append('license:("Creative Commons 0" OR "Attribution")')
    if filt:
        p["filter"] = " ".join(filt)
    data = http_json(f"{FREESOUND}/search/text/?{urllib.parse.urlencode(p)}", fs_headers())
    return [(r["id"], r["name"], r["username"], r["duration"], r["license"].rstrip("/").split("/")[-2:][0].upper(), "freesound")
            for r in data.get("results", [])]


def fs_get(id_):
    r = http_json(f"{FREESOUND}/sounds/{id_}/?fields=id,name,username,license,previews,url", fs_headers())
    url = r["previews"]["preview-hq-mp3"]  # high-quality 128 kbps MP3, available with an API key
    dest = OUT / f"fs_{slug(r['name'])}_{r['id']}.mp3"
    OUT.mkdir(parents=True, exist_ok=True)
    download(url, dest, fs_headers())
    credit({"file": dest.name, "title": r["name"], "author": r["username"], "license": r["license"],
            "source": "Freesound", "page": r["url"]})
    return dest


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("search")
    s.add_argument("query")
    s.add_argument("--source", choices=["openverse", "freesound"], default="openverse")
    s.add_argument("--kind", choices=["sfx", "music", "any"], default="any", help="Openverse only")
    s.add_argument("--commercial", action="store_true", help="only licenses that allow commercial use (monetised videos)")
    s.add_argument("--max-seconds", type=float)
    s.add_argument("--limit", type=int, default=15)
    g = sub.add_parser("get")
    g.add_argument("source", choices=["openverse", "freesound"])
    g.add_argument("id")
    r = sub.add_parser("openverse-register", help="one-time free Openverse API registration")
    r.add_argument("--name", required=True, help="a unique app name, e.g. my-video-tool")
    r.add_argument("--email", required=True)
    r.add_argument("--description", default="Personal tool for finding CC audio for my video edits")
    a = ap.parse_args()
    if a.cmd == "openverse-register":
        return ov_register(a)

    if a.cmd == "search":
        rows = ov_search(a) if a.source == "openverse" else fs_search(a)
        if not rows:
            print("No results.")
        for id_, title, author, secs, lic, src in rows:
            print(f"{str(id_):38} {secs:6.1f}s  {lic:10} {title[:45]:45} by {author[:20]} [{src}]")
    else:
        dest = ov_get(a.id) if a.source == "openverse" else fs_get(a.id)
        print(f"Saved {dest}\nCredit logged in {OUT / 'CREDITS.csv'}")


if __name__ == "__main__":
    main()
