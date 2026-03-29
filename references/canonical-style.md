# Canonical Visual Style — WarGames / NORAD CRT

This is the **mandatory** design language for all `/display` output. Every chart must follow this style.

## Core Aesthetic
- Military command center / NORAD / WarGames CRT terminal
- Deep black background (`#000a14`)
- Neon cyan as primary color (`#00e5ff`)
- Monospace typography throughout
- CRT scanline overlay + vignette
- Glowing text effects on key values
- Uppercase everything

## Font
```css
@import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap');
font-family: 'Share Tech Mono', 'Courier New', monospace;
```

## Color Palette
| Role | Color | Usage |
|------|-------|-------|
| Primary | `#00e5ff` | Titles, borders, default text |
| Amber/Warm | `#ffa726` | High temps, warnings, important values |
| Red/Alert | `#ff5252` | Critical values, UV alerts, "LIVE" indicator |
| Green/Good | `#69f0ae` | Positive values, low risk |
| Background | `#000a14` | Body background |
| Border | `rgba(0, 229, 255, 0.15)` | Card/section borders |
| Muted text | `opacity: 0.4-0.5` on primary color | Labels, secondary info |

## Glow Effects (mandatory on key values)
```css
.glow { text-shadow: 0 0 8px rgba(0, 229, 255, 0.6), 0 0 20px rgba(0, 229, 255, 0.2); }
.glow-amber { color: #ffa726; text-shadow: 0 0 8px rgba(255, 167, 38, 0.6), 0 0 20px rgba(255, 167, 38, 0.2); }
.glow-red { color: #ff5252; text-shadow: 0 0 8px rgba(255, 82, 82, 0.6); }
.glow-green { color: #69f0ae; text-shadow: 0 0 8px rgba(105, 240, 174, 0.6); }
```

## CRT Effects (always include)
```css
/* Scanlines */
body::before {
  content: '';
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    rgba(0, 0, 0, 0.15) 0px,
    rgba(0, 0, 0, 0.15) 1px,
    transparent 1px,
    transparent 3px
  );
  pointer-events: none;
  z-index: 100;
}

/* Vignette */
body::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.5) 100%);
  pointer-events: none;
  z-index: 99;
}
```

## Typography Sizes (minimum for Hub readability)

These are HARD MINIMUMS. The display is viewed on a Google Nest Hub from across the room.

| Element | Min Size | Notes |
|---------|----------|-------|
| Title (h1) | 30px | letter-spacing: 3-4px |
| Hero card title (#1) | 34px | letter-spacing: 2px |
| Card titles (#2, #3) | 22px | |
| Mini card titles (#4+) | 15px | |
| Summary/KPI values | 30-34px | Large glowing numbers |
| Stats/metric values | 17px | |
| Mini card scores | 22px | |
| Developer/subtitle | 15px | |
| Labels / secondary | 15px | Never below 13px |
| Detail values | 15px | |
| Rank numbers | 15-18px | |
| Genre pills | 11px | Only exception to 13px min |
| Footer | 14px | |

**Rule: NO text below 13px except genre pills and rank-bg ghosts.**

## Layout Structure
```
┌─────────────────────────────────────────────────┐
│ ☀ TITLE — UPPERCASE          ● LIVE FEED       │  ← h1 with glow
│                               SOURCE SYSTEM     │
│                               COORDINATES       │
├─────────────────────────────────────────────────┤
│ [METRIC 1]  [METRIC 2]  [METRIC 3]  [METRIC 4] │  ← summary bar
├─────────────────────────────────────────────────┤
│ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ... │
│ │DAY │ │DAY │ │DAY │ │DAY │ │DAY │ │DAY │     │  ← bordered cards
│ │icon│ │icon│ │icon│ │icon│ │icon│ │icon│     │
│ │88° │ │73° │ │74° │ │72° │ │70° │ │70° │     │  ← big glowing temps
│ │─── │ │─── │ │─── │ │─── │ │─── │ │─── │     │
│ │54° │ │56° │ │63° │ │61° │ │61° │ │60° │     │
│ │▓▓▓ │ │▓▓  │ │▓▓  │ │▓▓  │ │▓▓  │ │▓▓  │     │  ← bar gauge
│ │info│ │info│ │info│ │info│ │info│ │info│     │
│ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘     │
├─────────────────────────────────────────────────┤
│ SOURCE: API NAME             GENERATED DATETIME │  ← footer
└─────────────────────────────────────────────────┘
```

## Card Style
```css
border: 1px solid rgba(0, 229, 255, 0.15);
border-radius: 4px;
background: rgba(0, 229, 255, 0.02);
```

Active/highlighted card:
```css
border-color: rgba(0, 229, 255, 0.5);
background: rgba(0, 229, 255, 0.06);
box-shadow: 0 0 15px rgba(0, 229, 255, 0.1), inset 0 0 15px rgba(0, 229, 255, 0.03);
```

## Bar Gauges
```css
background: rgba(0, 229, 255, 0.1);  /* track */
.fill { background: linear-gradient(90deg, #00e5ff, #69f0ae); box-shadow: 0 0 6px rgba(0, 229, 255, 0.5); }
```

## SVG Charts (for line/area charts)
- Stroke: `#00e5ff`, stroke-width: 2-3
- Area fill: gradient from `rgba(0, 229, 255, 0.25)` to transparent
- Grid lines: `rgba(0, 229, 255, 0.08)`
- Axis labels: `#00e5ff` at opacity 0.5, monospace
- Data points: cyan circles with dark stroke
- Annotation labels: use glow-amber for highs, glow-green for lows

## Header Pattern
- Always include a blinking `● LIVE FEED` or similar status indicator (glow-red)
- Show data source system name
- Include coordinates or station ID when applicable

## Rules
1. NEVER use light/white backgrounds
2. NEVER use sans-serif fonts
3. ALL text must be uppercase
4. Key values MUST have glow effects
5. ALWAYS include CRT scanlines + vignette
6. Minimum 14px font size for any text
7. Footer ALWAYS shows source + generation timestamp
