# Adding photos

Photos go in `public/images/<folder>/`. The site picks them up automatically. Any image that isn't there yet shows a neutral off-white placeholder.

1. Name the file exactly as listed below. The extension can be `.webp`, `.jpg`, `.jpeg` or `.png`, and case doesn't matter.
2. Rebuild with `npm run dev` or `npm run build`. Both rebuild `data/generated/image-manifest.json` first.

Files with **REPLACE** anywhere in the name are **always ignored** (brief §13.1). They carry other companies' watermarks or overlays and must not be published. When the clean replacement arrives, save it under the base name in the table and it will appear.

## `public/images/products/` (brief §13.1)

**Every product photo is 1200×900 (4:3)**, so all products show at the same size. All three scripts below save through `scripts/lib/product-canvas.mjs`. For a cut-out on white or transparent, it trims the margin, scales the product to fill 92% of the canvas and centres it on #F6F9F5. A full photo with a real background is cropped to 4:3 if its shape is close to that, otherwise it is shown whole on #F6F9F5. If you drop a file straight into the folder instead, make it 1200×900 too.

`scripts/prepare-product-photos.mjs` makes these from the transparent PNG cut-outs in `_source/product-originals/`. The file-to-slot mapping is in the script. Run `node scripts/prepare-product-photos.mjs` after editing it.

`scripts/prepare-docx-product-photos.mjs` makes 01, 05, 08, 10, 11, 16, 19, 20, 22, 23, 24, 27 and 28 from the photos in the client's "Product and Description" docx (`_source/product-docx/`). It uses a photo only where the docx heading is the same product name as on the site, and skips photos with watermarks, overlays or collages.

`scripts/prepare-client-product-photos.mjs` makes `zero-leakage-filter-press-cloth`, `hdpe-filter-cloth`, `bolting-cloth`, `sfd-dust-collector-bags` and `13-lint-free-cloths` from the photos the client sent separately (`_source/product-client/`), and re-canvases `15-butterfly-filter-press-cloth` from its original kept there. It also makes 04, 06, 07, 09, 14, 17, 25, 30 and `dust-collection` from the client's "products image" PDF (extracted to `_source/product-client/pdf-*.jpg`). Each photo goes to the product named above it in the PDF. "Centrifuge bags" (04) and "Dust collection" are also the cards for those two categories.

Done so far: 01, 02, 04, 05, 06, 07, 08, 09, 10, 11, 13, 14, 15, 16, 17, 19, 20, 21, 22, 23, 24, 25, 27, 28 and 30, plus the client photos below the table.

| Base name | Product | Status in brief |
|---|---|---|
| 01-nutsche-filter-bags | Nutsche Filter Bags | Use |
| 02-pp-nylon-filter-bags-1 | PP & Nylon Filter Bags | Use |
| 03-pp-nylon-filter-bags-2 | PP & Nylon Filter Bags | Use |
| 04-centrifuge-bags | Centrifuge Bags (also the category card) | Use (client photo) |
| 05-fbd-bags | FBD Bags | Use |
| 06-dust-collector-bags | Dust Collector Bags | Use (client photo) |
| 07-ptfe-filter-bags | PTFE Filter Bags | Use (client photo, teal background dots removed) |
| 08-glass-fiber-filter-bags | Glass Fiber Filter Bags | Use |
| 09-pulverizer-balloon-filter-bags | Pulverizer Balloon Bags | Use (client photo) |
| 10-rvdf-bags | RVDF Bags | Use |
| 11-sparkler-filter-pads-1 | Sparkler Filter Pads | Use |
| 12-pp-pleated-cartridge-filters | PP Pleated Cartridges | **Replace** |
| 13-lint-free-cloths | Lint-Free Cloths | Use (client photo) |
| 14-filter-press-cloth | Filter Press Cloth | Use (client photo) |
| 15-butterfly-filter-press-cloth | Butterfly Filter Press Cloth | Use |
| 16-leaf-filter-bags | Leaf Filter Bags | Use |
| 17-candle-filter-bags | Candle Filter Bags | Use (client photo) |
| 18-candle-filter-bags | Candle Filter Bags | **Replace** |
| 19-pp-woven-cartridge-filters-1 | PP Woven Cartridges | Use |
| 20-pp-woven-cartridge-filters-2 | PP Woven Cartridges | Use |
| 21-peeler-centrifuge-bags | Peeler Centrifuge Bags | Use (client photo) |
| 22-jet-mill-filter-bags | Jet Mill Filter Bags | Use |
| 23-rcvd-filter-bags | RCVD Filter Bags | Use |
| 24-rvd-filter-bags | RVD Filter Bags | Use |
| 25-top-discharge-centrifuge-bags-1 | Top Discharge Centrifuge Bags | Use (client photo) |
| 26-top-discharge-centrifuge-bags-2 | Top Discharge Centrifuge Bags | Use |
| 27-bottom-discharge-centrifuge-bags | Bottom Discharge Centrifuge Bags | Use |
| 28-membrane-filter-bags | Membrane Filter Bags | Use |
| 29-sparkler-filter-pads-2 | Sparkler Filter Pads | **Replace** |
| 30-bag-lifting-centrifuge-bags | Bag-Lifting Centrifuge Bags | Use (client photo) |
| zero-leakage-filter-press-cloth | Zero Leakage Filter Press Cloth | Use (client photo) |
| hdpe-filter-cloth | HDPE Filter Cloth | Use (client photo) |
| bolting-cloth | Bolting Cloth | Use (client photo) |
| sfd-dust-collector-bags | SFD Dust Collector Bags | Use (client photo) |
| dust-collection | Dust Collection category card | Use (client photo) |

## `public/images/factory/` (brief §13.2)

These files are already filled from the client's Drive photos. `scripts/prepare-factory-photos.mjs` makes them from `_source/factory-originals/`: it crops to each slot, applies a light, consistent grade and exports WebP. To swap a photo, edit its line in the script and run `node scripts/prepare-factory-photos.mjs`, or drop a file with the slot name straight into this folder.

| Base name | Where it shows |
|---|---|
| hero | Home hero background (wide shot of the stitching or cutting floor) |
| why-riddhi | Home "Why Riddhi" (close-up of stitching) |
| process-cutting | Our Process, step 4 |
| process-stitching | Our Process, step 4 |
| gallery-1 … gallery-8 | About: Our Unit gallery |

## `public/images/people/` (optional, brief §2.3)

| Base name | Person |
|---|---|
| harshad-naik | Mr. Harshad Naik, Founder |
| bhavin-naik | Mr. Bhavin Naik, M.D. & CEO |

The Leadership section shows text only until these exist.

## Logo

Run `npm run logo` to rebuild every logo file and favicon from `_source/logo.png`. When the vector logo arrives, export it to the same filenames in `public/images/brand/`.
