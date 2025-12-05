# Smart-Pro.cz – Homepage UX/UI Wireframe (Dark Mode)

## 🎬 Sekce 1: Hero – Fullscreen Video Showreel

### Layout
```
┌─────────────────────────────────────────────────────┐
│                                                     │
│         [FULLSCREEN VIDEO BACKGROUND LOOP]          │
│                                                     │
│                    SMART PRO                        │
│         Vyprávíme příběhy, které zůstanou          │
│                                                     │
│              [↓ Scroll to explore]                  │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### Specifikace
- **Background**: Looped showreel video (MP4, muted, 30s sestřih nejlepších prací)
- **Overlay**: Tmavý gradient overlay (opacity 40%) pro čitelnost textu
- **Typografie**: 
  - H1: 72px, font-display: Outfit, font-weight: 700
  - Subheading: 24px, Inter Light, letter-spacing: 0.02em
- **Animace**: Fade-in při načtení (0.8s delay)
- **CTA**: Smooth scroll indikátor (animovaná šipka)

### Mobilní verze
- Video hero zachován, ale 80vh
- H1: 48px
- Odstranit CTA button, jen scroll hint

---

## 🖼️ Sekce 2: Vybrané práce (Featured Projects)

### Layout – Desktop
```
┌──────────────────────────────────────────────────────┐
│  VYBRANÉ PRÁCE                      [Vše →]         │
├──────────────────┬──────────────────┬───────────────┤
│                  │                  │               │
│   [Project 1]    │   [Project 2]    │ [Project 3]   │
│   Large Card     │   Large Card     │  Large Card   │
│   (Hover: GIF)   │   (Hover: GIF)   │ (Hover: GIF)  │
│                  │                  │               │
│   Klient         │   Klient         │  Klient       │
│   Kategorie      │   Kategorie      │  Kategorie    │
│                  │                  │               │
└──────────────────┴──────────────────┴───────────────┘
```

### Specifikace
- **Grid**: CSS Grid, 3 columns (desktop), gap: 24px
- **Card dimensions**: Aspect ratio 16:9, min-height: 400px
- **Hover efekt**: 
  - Statický thumbnail → switch na animated WebP/GIF preview
  - Scale transform: 1.02
  - Overlay s CTA: "Zobrazit projekt" (fade in)
- **Metadata pod thumbnailem**:
  - Klient jméno (uppercase, 12px, opacity 70%)
  - Kategorie badge (pill, accent color)

### Mobilní
- Single column stack
- Thumbnail: 90% šířky obrazovky
- Tap to play video preview (místo hover GIF)

---

## 🏢 Sekce 3: Důvěra – Loga Klientů

### Layout
```
┌────────────────────────────────────────────────────┐
│  SPOLUPRACOVALI JSME S                             │
├────────────────────────────────────────────────────┤
│                                                    │
│  [Logo 1] [Logo 2] [Logo 3] [Logo 4] [Logo 5]     │
│                                                    │
│  [Logo 6] [Logo 7] [Logo 8] [Logo 9] [Logo 10]    │
│                                                    │
└────────────────────────────────────────────────────┘
```

### Specifikace
- **Styling**: Grayscale filter (100%) + opacity 60%
- **Hover**: Color restoration + opacity 100% (smooth transition 0.3s)
- **Layout**: Flexbox wrap, justify-content: center
- **Logo rozměry**: Max-width: 140px, max-height: 60px
- **Spacing**: 48px mezi logy

### Mobilní
- Horizontal scroll carousel
- Swipe gesture enabled
- 3 loga visible at once

---

## 📊 Sekce 4: Služby v číslech (Stats)

### Layout
```
┌────────────────────────────────────────────────────┐
│                                                    │
│   500+              15 let           24/7          │
│   Projektů          Zkušeností       Podpora       │
│                                                    │
└────────────────────────────────────────────────────┘
```

### Specifikace
- **Background**: Dark-800 (#141414)
- **Čísla**: 64px, font-weight: 800, accent color
- **Popisky**: 18px, opacity 70%
- **Animace**: CountUp efekt při scroll-in (Intersection Observer)
- **Layout**: 3 columns, center aligned

---

## 🎯 Sekce 5: CTA – Start a Project

### Layout
```
┌────────────────────────────────────────────────────┐
│                                                    │
│         Máte příběh, který chcete vyprávět?        │
│                                                    │
│         [Spočítat cenu videa]  [Domluvit call]     │
│                                                    │
└────────────────────────────────────────────────────┘
```

### Specifikace
- **Background**: Gradient (Dark-900 → Dark-700)
- **Headline**: 48px, center aligned
- **Buttons**: 
  - Primary: Orange accent (#ff6b35), hover: darken 10%
  - Secondary: Outline style, white border
- **Padding**: 120px vertical

---

## 🔧 Interakce & Mikroanimace

### Scroll Behaviors
1. **Parallax hero**: Video scrolluje pomaleji než obsah (parallax efekt)
2. **Fade-in sections**: Všechny sekce fade-in při scroll do viewport (Intersection Observer)
3. **Navbar**: Transparent → Solid background po scroll 100px

### Hover States
1. **Project cards**: Thumbnail switch + scale + overlay CTA
2. **Buttons**: Scale 1.05 + shadow increase
3. **Logos**: Grayscale → color restoration

### Loading States
1. **Hero video**: Placeholder image (blurred, base64) než se načte video
2. **Thumbnails**: Progressive image loading (LQIP technique)

---

## 🌓 Dark Mode Palette

### Colors
```css
Background Primary:   #0a0a0a (Dark-900)
Background Secondary: #141414 (Dark-800)
Background Tertiary:  #1f1f1f (Dark-700)
Text Primary:         #ffffff (opacity 95%)
Text Secondary:       #ffffff (opacity 70%)
Accent:               #ff6b35
Accent Hover:         #e65a2a
Border:               #2a2a2a (Dark-600)
```

### Typografie
- **Display (Headings)**: Outfit (Google Fonts)
- **Body**: Inter (Google Fonts)
- **Monospace (Čísla)**: SF Mono / Courier New

---

## 📏 Spacing System (Tailwind)

- `spacing-xs`: 8px
- `spacing-sm`: 16px
- `spacing-md`: 24px
- `spacing-lg`: 48px
- `spacing-xl`: 80px
- `spacing-2xl`: 120px

---

## ✅ Accessibility Checklist

- [ ] Keyboard navigation pro všechny interaktivní elementy
- [ ] Focus states (outline) viditelné
- [ ] Video má pause tlačítko (přístupnost + motion sickness)
- [ ] Alt texty na všech obrázcích
- [ ] Aria labels na ikony bez textu
- [ ] Color contrast ratio min. 4.5:1 (text)

