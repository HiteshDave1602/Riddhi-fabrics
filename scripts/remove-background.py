"""
Cuts a product out of its photo background (rembg, u2net) and saves a transparent PNG.
Used for product photos shot on a plain coloured wall, so the product can sit on the site's
product background with no inner box (the prepare-*-product-photos scripts then put the PNG on
the shared canvas).

    .venv-images/Scripts/python scripts/remove-background.py <input> <output.png>

Setup: see scripts/process-allied-images.py (same .venv-images).
"""

import sys
from PIL import Image
from rembg import new_session, remove

src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")
cut = remove(im, session=new_session("u2net"), post_process_mask=True)
cut.save(out)
print(f"{out}  {cut.size[0]}x{cut.size[1]}")
