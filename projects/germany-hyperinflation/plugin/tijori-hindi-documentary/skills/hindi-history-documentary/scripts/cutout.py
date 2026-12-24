#!/usr/bin/env python3
"""cutout.py in.jpg out.png [model]  - remove background (pip install "rembg[cpu]"; model u2net_human_seg for people, u2net for objects)."""
import sys
from rembg import remove, new_session
from PIL import Image
remove(Image.open(sys.argv[1]), session=new_session(sys.argv[3] if len(sys.argv) > 3 else 'u2net_human_seg')).save(sys.argv[2])
