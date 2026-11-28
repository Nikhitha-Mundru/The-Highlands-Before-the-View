# The Highlands Before the View

The Highlands Before the View is a standalone static personal-learning project about cautious visual interpretation of approximate past vegetation and relative elevation around Abernethy Forest and Strathspey in the Cairngorms, Scotland.

## Artifact scope

This is an immutable presentation artifact rather than a GIS reconstruction, data release or publication-ready map. It contains no data import flow, analytics, editable drawing tools or hidden evidence claims. The conceptual polygons and profile patterns are hard-coded visual prompts.

## Files

- index.html contains the complete one-page structure, accessible copy and source placeholders.
- styles.css contains the responsive warm natural visual system and Leaflet adjustments.
- app.js contains the time-lens model, illustrative geometry, map interactions and accessible updates.
- README.md documents the intended interpretation boundary.

The files are intentionally co-located and require no build process.

## Interpretive contract

The three selectable lenses are deliberately provisional:

- Early Holocene, approximately 11,500 cal BP
- Pine expansion, approximately 7,000 cal BP
- Late Holocene, approximately 4,000 cal BP

Their polygons are hand-drawn conceptual zones, not data-derived boundaries. The coordinate arrays in app.js position those visual sketches and an approximate orientation marker; they are not observed vegetation data or a cited pollen-core location.

The right-side elevation profile is labelled schematic / inference. Its bands are relative descriptors such as upper or exposed terrain, broad slopes and lower wet settings. It does not provide observed historical elevation measurements or fixed vegetation thresholds.

## Evidence limits carried into the interface

- Pollen signals have source-area limits and are affected by transport, productivity and basin setting.
- A local pollen core does not map all regional vegetation.
- The optional Modern terrain view is present-day OpenTopoMap context, not a historic elevation surface.
- No precise reconstructed polygons or altitudinal limits are claimed.
- Dates and the approximate study marker require validation against the original dataset before publication.
- Exact pollen-core coordinates are intentionally not presented as verified metadata.

## Map dependencies

Leaflet 1.9.4 is loaded as a pinned public UMD CDN dependency. OpenStreetMap Standard is the default present-day basemap. A clearly labelled Modern terrain switch uses OpenTopoMap as a current topographic reference. No historical hillshade or elevation overlay is asserted.

The map remains an enhancement. If the browser cannot retrieve Leaflet or map tiles, the period notes, method limits, source panel and profile remain visible.

## Source handoff

The Sources panel names source identities and includes placeholders for verified citations and URLs. Before any public use, identify the original Abernethy Forest or Strathspey pollen-core dataset, confirm the record identifier, chronology, location metadata and relevant regional context, then replace only the matching placeholders.

No direct palaeoecological URLs, paper citations or precise core coordinates are fabricated in this project.

## Accessibility

The page uses semantic regions, labelled native radio and checkbox controls, keyboard-operable reset and map controls, visible focus states, live status updates, responsive layouts and text labels alongside all colour categories. The inline elevation schematic has an accessible title and description; it is not an external image asset.