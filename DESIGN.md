# Design Brief: Creative Vision 24-7

**Purpose & Context**: Bangladeshi news, TV, and magazine website. Broadcast-quality editorial platform for professional news delivery with urgency and authority.

**Tone**: Professional, authoritative, urgent yet trustworthy. Inspired by broadcast TV graphics and editorial news standards.

**Palette**:
| Token | OKLCH | Usage |
| --- | --- | --- |
| Background | 0.08 0 0 | Pure black (#000000) for gravitas |
| Foreground | 0.92 0 0 | Off-white for primary text |
| Card | 0.12 0 0 | Slightly lighter black for layering |
| Accent (Red) | 0.45 0.25 22 | #cc0000 for CTAs, active states, breaking news highlights |
| Muted | 0.25 0 0 | Subtle grey for secondary content |
| Border | 0.2 0 0 | Dark borders for definition on black |

**Typography**: Fraunces (serif display) for headlines, DM Sans (sans-serif) for body/UI. Bengali language throughout.

**Shape Language**: Minimal radius (0.25rem / 4px). Clean lines, sharp angles. News-serious aesthetic.

**Structural Zones**:
| Zone | Treatment |
| --- | --- |
| Header | Black bar with logo, tagline "NEWS • TRUTH • ENTERTAINMENT" in Bengali |
| Hero/Featured | Large story card with red accent bar on left or top |
| Content Grid | News cards arranged in editorial rows, alternating card backgrounds |
| Sidebar | Category navigation or breaking news ticker |
| Footer | Dark background with links, copyright |

**Elevation & Depth**: Layered blacks — `bg-background` (0.08) → `bg-card` (0.12) → `bg-muted/20` for subtle depth. Shadows minimal and professional (soft, dark greys). No glow or neon.

**Spacing & Rhythm**: Dense news-grid layout with generous gutters between sections. 1.5rem/2rem gaps between card rows. Breathing room around hero section.

**Component Patterns**: Card-based layout. News headlines in serif (Fraunces) 24–32px. Body text in DM Sans 14–16px. Red accent applied sparingly: active nav items, CTA buttons, breaking news badges, hover states on primary buttons.

**Motion**: Smooth 0.3s transitions (ease-out) on hover/focus. No bounce or playful easing — urgency without frivolity.

**Constraints**: No gradients. No heavy shadows. No rounded corners beyond 4px. No generic blue. Typography is the primary hierarchy tool, not color or effects.

**Signature Detail**: Red accent bar (2–4px) on featured story cards creates the "breaking news broadcast" feel. Matches TV chyron design language.

**Language**: All UI text in Bengali (বাংলা).
