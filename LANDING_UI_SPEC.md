# TradingOS Micro Landing UI Spec

## Scope
- One hero screen + one thesis block.
- Language: English.
- Purpose: Positioning clarity in 5-10 seconds with real workflow trust signal.

## Design Tokens
- Background: `#060b1a`
- Elevated bg: `#0d152e`
- Card bg: `rgba(13, 21, 46, 0.74)`
- Card border: `rgba(169, 193, 255, 0.26)`
- Text primary: `#f3f8ff`
- Text muted: `#b9c7ec`
- Primary action: gradient `#a0c2ff -> #6ea2ff`
- Signal accent: `#f59e0b`

## Typography
- Heading: `Space Grotesk` (700)
- Body: `Manrope` (500-700)
- Hero H1 size: `clamp(2rem, 5vw, 3.9rem)`
- Body size: `clamp(1.01rem, 1.7vw, 1.17rem)`

## Spacing + Radius
- Page max width: `1240px`
- Horizontal page padding: `28px` desktop / `14px` mobile
- Hero column gap: `28px`
- Video shell padding: `12px`
- Radii: `30px` shell / `22px` video / `16px` cards

## Buttons
- Primary:
  - bg gradient, dark text
  - hover: lighter gradient + translateY(-1px)
  - shadow: `0 16px 34px rgba(43, 113, 255, 0.3)`
- Secondary:
  - translucent dark bg + border
  - hover: stronger border and bg
- Focus state:
  - `outline: 2px solid #d5e3ff`
  - `outline-offset: 2px`

## Responsive Behavior
- `>1120px`: two-column hero (copy + video)
- `<=1120px`: stacked hero, video below copy
- `<=860px`: thesis cards become one-column
- `<=520px`: CTA buttons full width, tighter callouts

## Motion Rules
- Hero + cards: light fade/rise reveal via `motion/react`
- Respect `prefers-reduced-motion`
- Video: `autoplay muted loop playsInline preload="metadata"`
- Off-screen optimization: pause video when out of viewport

## Asset Mapping
- Hero video source: `i/25april.mp4`
- Callouts mapped to flow:
  - node flow
  - docked chart
  - range selection and run
  - table-to-chart sync

