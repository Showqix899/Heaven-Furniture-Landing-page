# 🎬 Visual User Experience Flow

## Page Scroll Journey

```
┌─────────────────────────────────────────────────────────────────┐
│                         VIEWPORT                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ╔════════════════════════════════════════════════════════════╗ │
│  ║                      HERO SECTION                          ║ │
│  ║                                                            ║ │
│  ║  Left Content:           Right Background:               ║ │
│  ║  ┌─────────────────┐     ┌──────────────────────────┐    ║ │
│  ║  │ 🛋️ Furniture,  │     │  🌳 GROWING TREES 🌳     │    ║ │
│  ║  │   Crafted      │     │                          │    ║ │
│  ║  │   Around You   │     │  Trunks growing (2s)    │    ║ │
│  ║  │                │     │  Branches extending     │    ║ │
│  ║  │ [Button] [Link]│     │  Leaves fading in       │    ║ │
│  ║  └─────────────────┘     │  Text: "FROM TIMBER..." │    ║ │
│  ║                         └──────────────────────────┘    ║ │
│  ║  ↓ Scroll ↓ Scroll ↓ Scroll ↓                           ║ │
│  ╚════════════════════════════════════════════════════════╝ │
│                                                                   │
│  ↓ SCROLL DOWN ↓                                                 │
│                                                                   │
│  ╔════════════════════════════════════════════════════════════╗ │
│  ║             BRAND INTRO SECTION (Reveal)                  ║ │
│  ║  (Fades in & slides up as it enters viewport)             ║ │
│  ╚════════════════════════════════════════════════════════════╝ │
│                                                                   │
│  ↓ SCROLL DOWN ↓                                                 │
│                                                                   │
│  ╔════════════════════════════════════════════════════════════╗ │
│  ║          SOFA SHOWCASE SECTION (Reveal)                   ║ │
│  ║                                                            ║ │
│  ║  ┌──────────────────────────────────────────────────┐    ║ │
│  ║  │     Animated Carpentry Sofa Drawing             │    ║ │
│  ║  │                                                  │    ║ │
│  ║  │    ┌─────────────────────────────────┐           │    ║ │
│  ║  │    │ Frame drawing (3s animation)   │           │    ║ │
│  ║  │    │ with measurements:              │           │    ║ │
│  ║  │    │                                 │           │    ║ │
│  ║  │    │ ← ← ← 10 ft → → →              │           │    ║ │
│  ║  │    │ ┌─────────────────────────┐    │           │    ║ │
│  ║  │    │ │    🛋️ SOFA          │    │           │    ║ │
│  ║  │    │ │    Drawn Line by Line  │ 3ft           │    ║ │
│  ║  │    │ │    with Dimensions     │ ↓             │    ║ │
│  ║  │    │ │    (2.5 ft arm height) │    │           │    ║ │
│  ║  │    │ └─────────────────────────┘    │           │    ║ │
│  ║  │    └─────────────────────────────────┘           │    ║ │
│  ║  │                                                  │    ║ │
│  ║  │  10 ft │ 3 ft │ 100% Custom Fit                │    ║ │
│  ║  └──────────────────────────────────────────────────┘    ║ │
│  ║                                                            ║ │
│  ╚════════════════════════════════════════════════════════════╝ │
│                                                                   │
│  ↓ SCROLL DOWN ↓                                                 │
│                                                                   │
│  ╔════════════════════════════════════════════════════════════╗ │
│  ║        HORIZONTAL SCROLL FURNITURE GALLERY                ║ │
│  ║                                                            ║ │
│  ║  ← Navigation →                                           ║ │
│  ║                                                            ║ │
│  ║  ┌──────────────────────────────────────────────────────┐ ║ │
│  ║  │ Category: Living Room                          [≡]   │ ║ │
│  ║  │ Luxury Sofa                              Customize   │ ║ │
│  ║  │                                                    │ │ ║ │
│  ║  │ [Icon]                              10 ft × 3 ft │ │ ║ │
│  ║  │                                                    │ │ ║ │
│  ║  │ Hand-crafted with premium wood frame...        │ │ ║ │
│  ║  └──────────────────────────────────────────────────────┘ ║ │
│  ║                                                            ║ │
│  ║  Progress: [████████░░░░░░░░░░░░░░░░░░░░░░░░] 1 / 5     ║ │
│  ║            ↑ Scroll horizontally ↑                       ║ │
│  ║                                                            ║ │
│  ║  (Scroll left/right to see more pieces)                  ║ │
│  ║   ← Sofa → Bed → Table → Desk → Cabinet →                ║ │
│  ║                                                            ║ │
│  ╚════════════════════════════════════════════════════════════╝ │
│                                                                   │
│  ↓ SCROLL DOWN ↓                                                 │
│                                                                   │
│  ╔════════════════════════════════════════════════════════════╗ │
│  ║              WHY CHOOSE HEAVEN (Reveal)                   ║ │
│  ║              8 Reasons Grid (Staggered)                   ║ │
│  ║  ┌─────────┬─────────┬─────────┬─────────┐               ║ │
│  ║  │01       │02       │03       │04       │               ║ │
│  ║  │[Icon]   │[Icon]   │[Icon]   │[Icon]   │               ║ │
│  ║  │Reason 1 │Reason 2 │Reason 3 │Reason 4 │               ║ │
│  ║  └─────────┴─────────┴─────────┴─────────┘               ║ │
│  ║  ┌─────────┬─────────┬─────────┬─────────┐               ║ │
│  ║  │05       │06       │07       │08       │               ║ │
│  ║  │[Icon]   │[Icon]   │[Icon]   │[Icon]   │               ║ │
│  ║  │Reason 5 │Reason 6 │Reason 7 │Reason 8 │               ║ │
│  ║  └─────────┴─────────┴─────────┴─────────┘               ║ │
│  ║                                                            ║ │
│  ║  (Each item fades in with 90ms stagger)                  ║ │
│  ╚════════════════════════════════════════════════════════════╝ │
│                                                                   │
│  ↓ SCROLL DOWN ↓ (Continue as normal...)                        │
│                                                                   │
│  CATEGORIES → TESTIMONIAL → MILESTONES → FOOTER               │
│  (All with reveal-on-scroll animations)                        │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

## 🎬 Animation Timeline

### Hero Section (On Load)
```
0s    ├─ Growing Trees Appear
      │
0s    ├─ Trunk Starts Growing
      ├─ └─ Duration: 2s
      │
0.3s  ├─ First Branch Extends
      ├─ └─ Duration: 2.5s
      │
0.6s  ├─ Second Branch Extends
      │
0.9s  ├─ Third Branch Extends
      │
1.5s  ├─ Leaves Fade In (Start)
      ├─ └─ Duration: 1.5s
      │
2.5s  ├─ Text "FROM TIMBER..." Appears
      │
3.5s  └─ Animation Complete ✓
```

### Sofa Showcase (On Scroll Into View)
```
0s    ├─ Reveal Animation Starts
      ├─ └─ Fade-in + 28px slide-up (0.9s)
      │
2s    ├─ Sofa Drawing Begins
      ├─ Frame: Draws for 3s
      │
2.2s  ├─ Back Rest: Draws (staggered +0.2s)
      │
2.4s  ├─ Seat: Draws (staggered +0.4s)
      │
2.6s  ├─ Arms & Legs: Draw (staggered +0.6s)
      │
4s    ├─ Dimension Lines Appear
      │
4.5s  ├─ Measurement Text Fades In
      │
5s    └─ Animation Complete ✓
```

### Horizontal Scroll Gallery (Visible)
```
User Scrolls Left ← ← ← ← ← ← ← ← ←
    ↓
Progress Bar Updates (0% → 100%)
    ↓
Item Counter Updates (1/5 → 2/5 → 3/5, etc.)
    ↓
Smooth Scroll Animation (0.3s per item movement)
    ↓
Hover Effects Trigger (Item lifts, shadow grows)
```

### Grid Sections (On Scroll Into View)
```
Heading Fades In → Description Fades In → Grid Items Cascade
                                          ↓
                    Item 1: Fade-in (delay: 0ms)
                    Item 2: Fade-in (delay: 90ms)
                    Item 3: Fade-in (delay: 180ms)
                    Item 4: Fade-in (delay: 270ms)
                    ...and so on
```

## 📊 Interaction Points

### Hero Section
- **Falling Leaves**: Continuous animation
- **Scroll Cue Pulse**: Continuous pulse (2.2s loop)
- **Buttons**: Hover lift effect (hover:-translate-y-0.5)

### Sofa Showcase
- **Scroll Reveal**: Fade-in animation on viewport entry
- **Animated SVG**: Auto-plays 3s drawing animation

### Horizontal Gallery
- **Left/Right Buttons**: Click to scroll by 80vw
- **Progress Bar**: Animates as user scrolls
- **Item Hover**: Lifts up, shadow grows, glow appears
- **Item Counter**: Updates in real-time

### Other Sections
- **Links**: Focus ring (2px brass outline, 3px offset)
- **Button Hover**: Slide up + background change
- **All Text**: Selection = brass background + teal text

## 🎨 Color Scheme in Animations

| Element | Color | Usage |
|---------|-------|-------|
| Trees | #BD9A5D | Branches, measurements |
| Tree Trunks | #8A5D3A | Wood tone |
| Tree Foliage | #DEC48E | Leaves, accents |
| Sofa Frame | #BD9A5D | Drawing lines |
| Measurements | #DEC48E | Dimension text |
| Progress Bar Fill | Gradient | brass → brass-light |
| Background | #F6F1E6 | Default backdrop |

## ♿ Accessibility Notes

- **Prefers Reduced Motion**: All animations disabled
- **Keyboard Navigation**: Arrow buttons fully accessible
- **Color Contrast**: 7:1+ ratio (WCAG AAA)
- **ARIA Labels**: "Scroll left", "Scroll right", etc.
- **Text Always Readable**: Not hidden by animations

---

**Overall Experience**: A sophisticated, modern landing page with premium animations that showcase the furniture craftsmanship through visual storytelling.
