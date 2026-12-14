# SVG & 16:9 Slide Canvas Geometry Recipes

Load this reference when inspecting, authoring, or auditing pixel-bounded SVG or DrawingML PPTX slide diagrams (`1280 × 720` standard 16:9 canvas). All coordinates scale proportionally if a deck uses `1920 × 1080` (`1.5×`).

---

## 1. Canvas Slot Budgets (`1280 × 720` Default Reference Grid)

When editing an **existing deck or template** (including top/bottom splits, left-card/right-diagram layouts, 4:3 canvases, or custom margins), **always measure and inherit the host slide's existing slot coordinates first**. Use the coordinates below as the **default 16:9 reference grid** when authoring a standalone slide from scratch:

| Layout Mode | Diagram Slot Bounds (`x, y, w, h`) | Adjacent Argument Cards (Default Right-Split Reference) | Capacity Ceiling |
| :--- | :--- | :--- | :--- |
| **Split (`~70 : 30`)** | `x=38..894, y=112..660` (`856 × 548`) | `x=946..1242` (`w=296`), 2 cards (`h=232` each) or 3 cards (`h=132` each: Challenge / Solution / Impact) — or bottom/top summary strip when the deck stacks vertically | 1 primary mechanism; `10–22` boxes (hard ceiling `<= 28`), `80–200` CJK chars / `50–130` English words (hard ceiling `<= 260` CJK / `<= 170` words); up to `3` horizontal bands or `3` side-by-side columns (`A2` compact, `A3`, `A4`, `A5`). Never stack 2 independent heavy mechanisms |
| **Full-Canvas (`100%`)** | `x=38..1242, y=112..660` (`1204 × 548`) | None (narrative carried by top/left headers and Speaker Notes) | `12–25` boxes (hard ceiling `<= 28`), `100–220` CJK chars / `65–140` English words (hard ceiling `<= 260` CJK / `<= 170` words); `4` full-stack layers + left spine + right pillar (`A1` locator map: `15–20` modules, zero sub-slide thresholds/cases), `5`-stage pipelines, `3`-column `Problem ↔ Solution` maps, `A6` sandwich |

**Breathing-room margins & host-deck chrome preservation:**
- Outer gap between adjacent `L1` zones: `12–16px`.
- Inner padding inside an `L1` zone below its top pill bar: `34–40px` from zone top; `10–14px` left/right/bottom.
- Gap between sibling `L2` group cards or `L3` operator capsules: `8–14px`.
- Connector/branch label clearance: keep `>= 8px` whitespace between any connector label (`Yes`, `No`, retry trigger) and the nearest container border so text never crowds an edge.
- **Host-deck chrome inheritance:** When redrawing a slide belonging to an existing deck, keep the deck's original slide-title alignment (e.g., centered `text-anchor="middle"` vs. left-aligned), divider line, footer page number, and adjacent summary card chrome (`Split` mode). Place optional 2–3 color semantic legends cleanly inside the diagram's top edge or corner rather than shifting a centered title off-center.

---

## 2. Typography Floor & Alignment Formulas

- **Hard minimum font size & anti-shrink rule:** `12px` floor across the entire canvas, with **`14–15px`** for primary module/operator labels (`12–13px` reserved strictly for secondary subtitles, micro-artifact cells, or bottom case strips — **never** drop 100% of a diagram to `12–13px` to cram `40+` boxes; simplify, offload prose, or split into 2 slides instead).
- **Hierarchy scale:**
  - Slide title: `30–32px` bold (`#1A1A1A`)
  - Left layer spine / major pillar header: `14–15px` bold (`#FFFFFF`) + optional `12px` regular subtitle (`dy="20"`)
  - `L1` / `L2` container header pill & primary module box: `13.5–15px` bold
  - `L3` operator capsule: `13–14px` (`12–13px` for dense micro-artifact table or case walkthrough lines)
- **Vertical centering inside standalone cards:**
  Compute the first line's `<text y="...">` baseline deterministically so top and bottom whitespace never drift apart by `>= 18px`:
  ```text
  y0 = round(box_y + box_h / 2 - (total_dy - 0.68 * font_size) / 2)
  ```
  where `total_dy` is the sum of `dy` attributes across subsequent `<tspan>` lines.
- **Inline bold/color highlight on a single wrapped line:**
  Nest styling `<tspan>` inside the line-positioning `<tspan x="..." dy="...">` (never add `dy` on an inline highlight span):
  ```xml
  <tspan x="60" dy="22"><tspan fill="#C62828" font-weight="700">瓶颈：</tspan>网页手动触发评测，无法连续跑多轮实验</tspan>
  ```
- **Multi-column micro-tables:**
  Split each column into its own `<text x="col_x">` element sharing fixed row `y` / `dy` values — never align table columns with space padding inside a single `<text>`.

---

## 3. Reusable Vector Primitives (SVG-to-PPTX Safe)

### A. Native-Safe Orthogonal Arrows (Zero Tilted or Oversized Arrowheads)
DrawingML PPTX exporters often convert `<path marker-end="...">` into custom geometry with tilted arrowheads, and default `strokeWidth` marker units map to oversized `lg` arrowheads. Follow three rules:
1. Declare markers with `markerUnits="userSpaceOnUse"` and `markerWidth="5.8" markerHeight="5.8"` (`< 6.0` maps cleanly to DrawingML `sm`):
   ```xml
   <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5"
     markerWidth="5.8" markerHeight="5.8" markerUnits="userSpaceOnUse" orient="auto">
     <polygon points="0,1 10,5 0,9" fill="#3171FA"/>
   </marker>
   ```
2. For multi-segment orthogonal turns, draw the bends as a plain `<path fill="none" .../>` **without** markers, and place the arrowhead on a separate terminal `<line ... marker-end="url(#arr-blue)"/>` (`length >= 13px` unidirectional, `>= 28px` bidirectional):
   ```xml
   <path d="M 240,310 L 240,260 L 380,260" fill="none" stroke="#D97706" stroke-width="1.5"/>
   <line x1="380" y1="260" x2="412" y2="260" stroke="#D97706" stroke-width="1.5" marker-end="url(#arr-orange)"/>
   ```
3. Between major horizontal architecture layers, prefer short wide **chevron/block polygons** (`支撑` / `应用` / `推动落地`) over thin single-pixel lines:
   ```xml
   <polygon points="440,214 492,214 492,222 508,222 466,234 424,222 440,222"
     fill="#DBEAFE" stroke="#60A5FA" stroke-width="1.2"/>
   ```

### B. Spotlight Zoom-In Cone (`A2`)
Keep each top-band pipeline box to a **1-line stage title** (never stuff 3–4 lines of sub-bullets into the top band, which fragments focus and starves the lower cards). Place projector-visible projection polygons **behind** both the upper pipeline band and lower detail cards, pairing a saturated tint (`opacity="0.82"`) with `1px` side guide strokes so the zoom cone never washes out to invisible white on bright conference-room projectors:
```xml
<polygon points="274,250 436,250 764,477 168,477" fill="#FDE68A" fill-opacity="0.45" stroke="#F59E0B" stroke-width="1" stroke-dasharray="4,3"/>
```
Use visible sky-blue (`fill="#DBEAFE" fill-opacity="0.65" stroke="#93C5FD"`) for blue stages and warm-amber (`fill="#FDE68A" fill-opacity="0.45" stroke="#F59E0B"`) for accent-orange stages, and limit lower deep-dive cones to **2–3 focal mechanisms** per slide.

### C. Database Cylinder (`M3`)
Use clean vector cylinders (`rx` body + top ellipse cap) to distinguish stateful read-write sandboxes (`#3171FA` blue stroke) from read-only reference stores (`#2E7D32` green stroke):
```xml
<g transform="translate(300, 588)">
  <path d="M 0,10 L 0,50 A 56,9 0 0,0 112,50 L 112,10 Z" fill="#FFFFFF" stroke="#3171FA" stroke-width="1.4"/>
  <ellipse cx="56" cy="10" rx="56" ry="9" fill="#EDF4FF" stroke="#3171FA" stroke-width="1.4"/>
  <text x="56" y="33" text-anchor="middle" fill="#1E3A8A" font-size="12" font-weight="700">订单主库</text>
  <text x="56" y="48" text-anchor="middle" fill="#475569" font-size="12">克隆写隔离分支</text>
</g>
```

### D. Folded-Corner Document Schema Card (`M1`)
```xml
<g transform="translate(520, 430)">
  <path d="M 0,0 L 164,0 L 180,16 L 180,128 L 0,128 Z" fill="#EDF4FF" stroke="#60A5FA" stroke-width="1.3"/>
  <path d="M 164,0 L 164,16 L 180,16 Z" fill="#BFDBFE" stroke="#60A5FA" stroke-width="1.1"/>
  <text x="12" y="22" fill="#1E3A8A" font-family="Consolas, monospace" font-size="12" font-weight="700">tenant_id = "T1001"</text>
</g>
```

### E. Prefix-Cache / Scope Lock Bracket (`M6`)
Span static + append-only blocks with an orthogonal bracket line and a centered solid green pill:
```xml
<path d="M 112,566 L 112,554 L 542,554 L 542,566" fill="none" stroke="#2E7D32" stroke-width="1.6"/>
<rect x="212" y="543" width="230" height="22" rx="11" fill="#2E7D32"/>
<text x="327" y="558" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">前缀缓存锁定区（命中率 65% → 92%）</text>
```

### F. Pure Vector Glyphs Only (No Color Emojis or Missing-Glyph Unicode)
Never place Unicode color emojis (`🔒`, `⚠️`, `🚀`, `✅`) **or** font-fragile symbolic Unicode characters (`✓`, `✗`, `→`, `①`–`⑨`, `•`, full-width `｜`) inside `<text>` elements — headless SVG rasterizers (`cairosvg`, Linux/macOS fallback fonts) frequently render them as missing-glyph tofu boxes (`□`), and emojis break vector PPTX styling.
- Draw compact pure SVG geometry (`<circle>`, `<path>`, `<line>`) directly, or reference standard SVG `<use href="#..."/>` `<defs>` symbols (use host-specific icon hooks such as `<use data-icon="..."/>` **only** when editing inside a workspace pipeline that explicitly compiles them):
  ```xml
  <!-- Pure-vector check & cross badges (16x16, zero font dependency) -->
  <g transform="translate(0, 0)">
    <circle cx="8" cy="8" r="7.5" fill="#E8F5E9" stroke="#2E7D32" stroke-width="1.2"/>
    <path d="M 4.5,8.2 L 7,10.7 L 11.8,5.5" fill="none" stroke="#2E7D32" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <g transform="translate(24, 0)">
    <circle cx="8" cy="8" r="7.5" fill="#FFEBEE" stroke="#C62828" stroke-width="1.2"/>
    <path d="M 5,5 L 11,11 M 11,5 L 5,11" fill="none" stroke="#C62828" stroke-width="1.8" stroke-linecap="round"/>
  </g>
  ```
- For inline separators inside labels, use safe ASCII (`|`, `/`, `-`) or spaced pills instead of full-width symbols; for numbered badges, draw a filled `<circle>` with an ASCII digit (`1`, `2`, `3`) centered inside.

---

## 4. Mandatory Render Self-Check (Direct Authoring)

Whenever authoring or redrawing an SVG file in an environment with a local renderer (`cairosvg`, Chromium, Inkscape, or workspace preview script), render the output to PNG and visually inspect it before declaring done:
1. **Zero missing-glyph boxes (`□`)**: inspect every badge, separator, arrow label, and bullet replacement for tofu glyphs.
2. **Zero clipping, overlap, or edge crowding**: verify every label stays inside its capsule with `>= 8px` clearance from outer container borders and zero `<tspan>` collisions.
3. **Zero diagonal/crossing connectors**: confirm every routing path bends orthogonally and return loops stay in outer corridors without slicing through sibling cards.
4. **Host-deck chrome parity**: confirm title alignment, footer position, and adjacent card styling match the source slide/deck unless the user explicitly requested a chrome redesign.
5. **Meaning after export**. Repeat the [readback](archetypes-and-micro-artifacts.md#readback-and-repair) on the final available render. Check that an edge still lands on its intended actor and that labels, rows and time markers still align with their owners. If something moved during conversion, repair the source and inspect the new render. Distinguish an inspected preview from a verified export.
