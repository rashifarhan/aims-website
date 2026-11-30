# Re-cutting product photos with an AI matte (30 Nov 2026)

The team's review found the product cut-outs had soft, uneven edges with white fringes on the dark grounds. Every
cut-out was re-cut with BiRefNet (the `birefnet-general` model through `rembg`, run locally, no paid service),
guided by the existing checked cut-out: the model's edge is kept, but only inside the old cut-out's footprint, so
mirror reflections and second views the old cut dropped stay dropped. Holes the model punches into shaded or glass
parts are refilled from the old cut. The outline is then de-whitened and each see-through pixel gets its own colour
back from the white it was mixed with.

```bash
python3 -m venv /tmp/matte && /tmp/matte/bin/pip install "rembg[cpu]"
# list.txt: one "source photo|current cut-out|output" per line. One photo per process (the model needs ~10 GB).
while read line; do echo "$line" > one.txt; /tmp/matte/bin/python docs/handoff/recut/recut.py one.txt; done < list.txt
```

Every result was checked on the dark ground at 3x. Kept on the earlier cut because the model did worse:
`zkteco-mars-b1200-double-swing-barrier-gate` (glass panels left an outline), `al-40b`, `kjz-03`, `kr601`, `lh4000`,
`zk-x990-c`, `fht2300`, `uhf1-tag2`, `acm-100s`, `zk15-series`, `zkteco-kr-502-wiegand-reader`. The hero SpeedFace
(`speedface-v5l`) has no source photo in the repository and is unchanged.

The real limit is the source photos: 1000 × 1000 px compressed JPEG-quality images. For premium edges at hero size,
ask ZKTeco for its official high-resolution (ideally transparent) product images.
