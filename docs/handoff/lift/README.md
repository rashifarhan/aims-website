# Product cut-outs (direction 2)

**Current images (1 Dec 2026):** the owner supplied AIMS's product images as true-transparency PNGs, trimmed to the
product (folder `AIMS-UAE-transparent-product-catalog/`, kept outside the repository). They replace every lifted
cut-out below, because the lifted ones had soft, white-fringed edges on the dark grounds. `owner-images.mjs` writes
them: stage cut-outs as PNG and product cut-outs as WebP, the long edge capped at 1200 px; the catalogue photos in
`public/images/products` and `public/images/software` keep the size `content/*.json` records, with the transparent
image placed where the product stood in the old studio photo. The SpeedFace (`speedface-v5l`, `speedface-v5l-p`,
`zkteco-speedface-v5l-qr`) keeps its earlier cut at the owner's request. The method below is history.

The stage photographs in `public/images/cutouts/` are AIMS's own product photos, lifted off their white studio
backgrounds with Apple's Vision subject lift (the model behind "Lift subject" in Photos; on device, macOS 14+), then
cleaned for a dark ground. It replaces `../cutout.py`, whose flood fill left a white rim and kept glass milky.

```bash
swiftc -O lift.swift -o lift
./lift ../../../public/images/products/<slug>.webp raw.png
python3 finish.py raw.png ../../../public/images/cutouts/<name>.png [left|right|all]
```

`finish.py` (numpy, Pillow) keeps one view when a photo shows two (`left`/`right`), removes the white the soft edge
picked up from the background, and tightens the edge. Check each result on a dark ground before using it. Vision
finds no subject in `inbio-pro-260`; that file is still the older cut.

## Every product page (`public/images/product-cutouts/`)

Each product page stands its product's own photograph on the night stage with no plate or frame (owner review,
29 Nov 2026), so all 162 photographs are lifted. Run from the repository root; the Node scripts use `sharp` from
`node_modules`, so no Python packages are needed:

```bash
swiftc -O docs/handoff/lift/lift.swift -o lift
./lift public/images/products/<name>.webp raw.png
node docs/handoff/lift/finish.mjs raw.png public/images/product-cutouts/<name>.webp
```

`finish.mjs` is `finish.py` for Node, writing WebP with alpha. Vision fails on 27 photographs: it finds no subject,
takes the person on a face terminal's screen for the subject, drops a reader's grey plate, or keeps the mirror
reflection under a product. Those are lifted with the flood-fill fallback instead, with the cut for the reflection
listed in `fallback.txt` (a fraction of the height for a straight bottom edge, `col:<from>` for one shot at an angle):

```bash
while read name cut; do
  node docs/handoff/lift/flood.mjs public/images/products/$name.webp public/images/product-cutouts/$name.webp $cut
done < docs/handoff/lift/fallback.txt
node docs/handoff/lift/manifest.mjs   # writes src/content/productCutouts.ts (each cut-out's size)
```

Check every result on the stage ground (`#143826`) before committing: no white rim, no reflection, nothing missing.
A unit test (`src/content/productCutouts.test.ts`) fails if a product has no cut-out.
