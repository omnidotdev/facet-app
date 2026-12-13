---
"@omnidotdev/facet": patch
---

`importSvg` now reads a whole SVG file the way it is written. A logo whose path has an `id` came out empty, a rounded rectangle (`rx`/`ry`) landed in the wrong place, and a `stroke-width` could change a rectangle's size; each attribute is now matched by its full name
