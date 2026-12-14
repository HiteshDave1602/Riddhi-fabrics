# Adding photos

Photos go in `public/images/<folder>/`. The site picks them up automatically. Any image that isn't there yet shows a neutral off-white placeholder.

1. Name the file exactly as listed below. The extension can be `.webp`, `.jpg`, `.jpeg` or `.png`, and case doesn't matter.
2. Rebuild with `npm run dev` or `npm run build`. Both rebuild `data/generated/image-manifest.json` first.

Files with **REPLACE** anywhere in the name are **always ignored** (brief §13.1). They carry other companies' watermarks or overlays and must not be published. When the clean replacement arrives, save it under the base name in the table and it will appear.

## `public/images/products/` (brief §13.1)

**Every product photo is 1200×900 (4:3)**, so all products show at the same size. All three scripts below save through `scripts/lib/product-canvas.mjs`. For a cut-out on white or transparent, it trims the margin, scales the product to fill 92% of the canvas and centres it on #F6F9F5. A full photo with a real background is cropped to 4:3 if its shape is close to that, otherwise it is shown whole on #F6F9F5. If you drop a file straight into the folder instead, make it 1200×900 too.

`scripts/prepare-product-photos.mjs` makes these from the transparent PNG cut-outs in `_source/product-originals/`. The file-to-slot mapping is in the script. Run `node scripts/prepare-product-photos.mjs` after editing it.

`scripts/prepare-docx-product-photos.mjs` makes 01, 05, 08, 10, 11, 16, 19, 20, 22, 23, 24, 27 and 28 from the photos in the client's "Product and Description" docx (`_source/product-docx/`). It uses a photo only where the docx heading is the same product name as on the site, and skips photos with watermarks, overlays or collages.

`scripts/prepare-client-product-photos.mjs` makes `zero-leakage-filter-press-cloth-white` (client shot sent in chat 2026-12-14), `hdpe-filter-cloth`, `bolting-cloth`, `sfd-dust-collector-bags-hd` (client white studio shot sent in chat 2026-12-14) and `13-lint-free-cloths` from the photos the client sent separately (`_source/product-client/`), and makes `15-butterfly-filter-press-cloth-white` from the client's white studio shot (2026-12-14). It also makes 25 (as `25-top-discharge-centrifuge-bags-fill`) from the client's "products image" PDF (extracted to `_source/product-client/pdf-*.jpg`); each photo goes to the product named above it in the PDF. On 2026-12-14 the client sent white studio shots in chat (`_source/product-client/*-white.png`): `14-filter-press-cloth-white`, `04-centrifuge-bags-white` (also the Centrifuge Bags card), and the category cards `liquid-filtration-white`, `dryer-mill-bags-white`, `dust-collection-white` and the square Allied Products card `allied-products-card-square` (`scripts/prepare-allied-card.mjs`). Also `05-fbd-bags-new`, `24-rvd-filter-bags-white`, `22-jet-mill-filter-bags-white`, `23-rcvd-filter-bags-white`, `09-pulverizer-balloon-filter-bags-white`, `07-ptfe-filter-bags-white`, `16-leaf-filter-bags-white`, `17-candle-filter-bags-white`, `11-sparkler-filter-pads-white` and `30-bag-lifting-centrifuge-bags-white` (sharper bag-lifting shot, replacing the PDF one). A replaced photo always gets a new file name so caches can't keep the old one.

`scripts/prepare-last-changes-photos.mjs` makes the photos from the client's "last Changes required on website" document (2026-12-14; its images saved as `_source/product-client/last-changes/image1–3.png`): the second Dust Collector Bags photo cropped out of a web screenshot (`06-dust-collector-bags-trio-white`; the main photo is now the client's studio shot `06-dust-collector-bags-cage-hd`) and `12-pp-pleated-cartridge-filters-soft`. They are small web images, so cut-outs are enlarged at most 1.5× (smaller canvas instead of 1200×900) and saved at WebP quality 85.

Done so far: 01, 02, 04, 05, 06, 07, 08, 09, 10, 11, 13, 14, 15, 16, 17, 19, 20, 21, 22, 23, 24, 25, 27, 28 and 30, plus the client photos below the table.

| Base name | Product | Status in brief |
|---|---|---|
| 01-nutsche-filter-bags-white | Nutsche Filter Bags (same client photo as the Liquid Filtration card) | Use (client photo) |
| 02-pp-nylon-filter-bags-1 | PP & Nylon Filter Bags | Use |
| 03-pp-nylon-filter-bags-2 | PP & Nylon Filter Bags | Use |
| 04-centrifuge-bags-white | Centrifuge Bags (also the category card) | Use (client photo) |
| 05-fbd-bags-new | FBD Bags | Use (client photo) |
| 06-dust-collector-bags-cage-hd | Dust Collector Bags (main: client white studio shot of bags and cage, sent in chat 2026-12-14) | Use (client photo) |
| 06-dust-collector-bags-trio-white | Dust Collector Bags (2nd, key page gallery: three bags, 602×452) | Use (client document) |
| 07-ptfe-filter-bags-white | PTFE Filter Bags | Use (client photo) |
| 08-glass-fiber-filter-bags-hd | Glass Fiber Filter Bags (1615×974 shelf photo cut to 4:3, shown edge to edge) | Use (client photo) |
| 09-pulverizer-balloon-filter-bags-white | Pulverizer Balloon Bags | Use (client photo) |
| 10-rvdf-bags-fill | RVDF Bags (500×281 video still, cut to 4:3 and shown edge to edge; see lib/images.ts fullBleedImages) | Use (low resolution) |
| 11-sparkler-filter-pads-white | Sparkler Filter Pads (client white studio shot sent in chat 2026-12-14) | Use |
| 12-pp-pleated-cartridge-filters | PP Pleated Cartridges | **Replace** |
| 12-pp-pleated-cartridge-filters-soft | PP Pleated Cartridges (2nd: client document photo on its soft grey background, padded to 4:3, 591×443, edge to edge) | Use (client document) |
| manual-centrifuge-bags-hd | Manual Centrifuge Bags (client white studio shot sent in chat 2026-12-14) | Use (client photo) |
| 13-lint-free-cloths-white | Lint-Free Cloths (on pure white for the Allied frame) | Use (client photo, 300 px: low resolution) |
| 14-filter-press-cloth-white | Filter Press Cloth | Use (client photo) |
| 15-butterfly-filter-press-cloth-white | Butterfly Filter Press Cloth | Use |
| 16-leaf-filter-bags-white | Leaf Filter Bags | Use (client photo) |
| 17-candle-filter-bags-white | Candle Filter Bags | Use (client photo) |
| 18-candle-filter-bags | Candle Filter Bags | **Replace** |
| 19-pp-woven-cartridge-filters-1 | PP Woven Cartridges (second photo; not shown, as the product has no own page) | Use |
| 20-pp-woven-cartridge-filters-hd | PP Woven Cartridges (main photo: client white studio shot, 1536×1024, padded to 4:3 with its own #fefefe background and shown edge to edge) | Use |
| 21-peeler-centrifuge-bags-white | Peeler Centrifuge Bags | Use (client photo) |
| 22-jet-mill-filter-bags-white | Jet Mill Filter Bags | Use (client photo) |
| 23-rcvd-filter-bags-white | RCVD Filter Bags | Use (client photo) |
| 24-rvd-filter-bags-white | RVD Filter Bags | Use (client photo) |
| 25-top-discharge-centrifuge-bags-fill | Top Discharge Centrifuge Bags (client close-up, trimmed to 4:3 and shown edge to edge; see lib/images.ts fullBleedImages) | Use (client photo) |
| 26-top-discharge-centrifuge-bags-2 | Top Discharge Centrifuge Bags | Not supplied yet (removed from the gallery 2026-12-14) |
| 27-bottom-discharge-centrifuge-bags-white | Bottom Discharge Centrifuge Bags | Use (client photo) |
| 28-membrane-filter-bags-white | Membrane Filter Bags | Use (client photo) |
| 29-sparkler-filter-pads-2 | Sparkler Filter Pads | **Replace** |
| 30-bag-lifting-centrifuge-bags-white | Bag-Lifting Centrifuge Bags | Use (client photo) |
| zero-leakage-filter-press-cloth-white | Zero Leakage Filter Press Cloth | Use (client photo) |
| hdpe-filter-cloth-hd | HDPE Filter Cloth (client roll close-up sent in chat 2026-12-14, cut to 4:3 and shown edge to edge) | Use (client photo) |
| bolting-cloth-hd | Bolting Cloth (client roll photo sent in chat 2026-12-14, cut to 4:3 and shown edge to edge) | Use (client photo) |
| sfd-dust-collector-bags-hd | SFD Dust Collector Bags (client white studio shot sent in chat 2026-12-14) | Use (client photo) |
| dust-collection-white | Dust Collection category card | Use (client photo) |
| liquid-filtration-white | Liquid Filtration category card | Use (client photo) |
| dryer-mill-bags-white | Dryer & Mill Bags category card | Use (client photo) |
| allied-products-card-square | Allied Products category card (square, made by scripts/prepare-allied-card.mjs; frame colour #fefefe) | Use (client photo) |

## `public/images/factory/` (brief §13.2)

These files are already filled from the client's Drive photos. `scripts/prepare-factory-photos.mjs` makes them from `_source/factory-originals/`: it crops to each slot, applies a light, consistent grade and exports WebP. To swap a photo, edit its line in the script and run `node scripts/prepare-factory-photos.mjs`, or drop a file with the slot name straight into this folder.

| Base name | Where it shows |
|---|---|
| hero | Home hero background (wide shot of the stitching or cutting floor) |
| why-riddhi | Home "Why Riddhi" (close-up of stitching) |
| process-cutting-laser | Our Process, step 4 (left) |
| process-stitching-seam | Our Process, step 4 (right) |
| gallery-1 … gallery-5, gallery-laser-cutting, gallery-cutting-table | About: Our Unit gallery (order set in `lib/images.ts`; give a swapped photo a new name so caches don't show the old one) |

## `public/images/people/` (optional, brief §2.3)

| Base name | Person |
|---|---|
| harshad-naik | Mr. Harshad Naik, Founder |
| bhavin-naik | Mr. Bhavin Naik, M.D. & CEO |

The Leadership section shows text only until these exist.

## Logo

Run `npm run logo` to rebuild every logo file and favicon from `_source/logo.png`. When the vector logo arrives, export it to the same filenames in `public/images/brand/`.
