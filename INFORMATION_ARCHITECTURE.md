# Smart-Pro.cz – Informační Architektura & Sitemap

## 🎯 Cíle webu
- Prezentovat portfolio jako vizuální storytelling
- Získat důvěru korporátních klientů
- Umožnit rychlé pochopení služeb a technického zázemí
- Conversion: kontaktní formulář / kalkulačka ceny

---

## 📐 Struktura webu (Sitemap)

```
Homepage (/)
│
├── Portfolio (/portfolio)
│   ├── Všechny projekty (/portfolio)
│   ├── Promo & TV Spoty (/portfolio?category=promo)
│   ├── Event Video (/portfolio?category=event)
│   ├── Livestreaming (/portfolio?category=livestream)
│   ├── VR & 360° Video (/portfolio?category=vr)
│   ├── Animace & Motion (/portfolio?category=animation)
│   └── Detail projektu (/portfolio/[slug])
│
├── Služby (/sluzby)
│   ├── Promo videa & TV spoty
│   ├── Event videa
│   ├── Livestreaming
│   ├── VR & 360° video
│   ├── Animace & Postprodukce
│   └── Technické zázemí
│
├── O nás / Backstage (/o-nas)
│   ├── Náš příběh
│   ├── Tým & Technika
│   └── Behind the Scenes fotky
│
├── Kontakt (/kontakt)
│   ├── Kontaktní formulář
│   ├── Kalkulačka ceny videa (interaktivní)
│   └── Lokace & Info
│
└── Admin (/admin)
    └── Decap CMS Dashboard
```

---

## 🏷️ Kategorie pro Portfolio (Filtrovatelné)

### Primární kategorie:
1. **Promo** – Reklamní videa, TV spoty, social media content
2. **Event** – Konference, firemní akce, sportovní eventy, večírky
3. **Livestream** – Multi-camera live broadcasting, webináře
4. **VR & 360°** – Imerzivní video, virtuální prohlídky
5. **Animation** – 2D/3D animace, motion graphics, infografiky
6. **Corporate** – Firemní videa, case studies, tutoriály

### Sekundární tagy (volitelné):
- Industry: Tech, Fashion, Automotive, FMCG, Sport
- Format: YouTube, TV, Instagram/TikTok, Web

---

## 🔍 User Flows

### Flow 1: Návštěvník hledající inspiraci
```
Homepage Hero (Showreel) 
→ Scroll down (Vybrané práce) 
→ Kliknutí na projekt 
→ Detail s full case study 
→ CTA: "Start a Project"
```

### Flow 2: Klient s konkrétní potřebou
```
Menu → Služby 
→ Livestreaming 
→ Příklady prací 
→ Kontakt / Kalkulačka
```

### Flow 3: HR / Novinář
```
Menu → O nás 
→ Tým 
→ Behind the Scenes 
→ Kontakt
```

---

## 📱 Responsive Priority

### Desktop (1920px+)
- Fullscreen video hero
- 3-column masonry grid
- Horizontální scroll pro loga klientů

### Tablet (768-1024px)
- 2-column grid
- Hero video zachován, ale 90vh

### Mobile (< 768px)
- 1-column stack
- Hero video na 80vh
- Touch-optimalizované filtry (horizontální scroll tags)

---

## ⚡ Performance Cíle
- Lighthouse Score: 90+ (Performance, SEO, Accessibility)
- First Contentful Paint: < 1.5s
- Lazy loading všech video embedů
- WebP/AVIF thumbnaily s fallbackem
- Preload critical fonts (Inter, Outfit)

---

## 🎨 Key UX Principy
1. **Video First** – Minimalizovat text, nechat mluvit práci
2. **Dark Mode Default** – Kreativní vibe, vyniknou barvy z videí
3. **Hover Interactions** – Preview GIF/WebP při najetí na projekt
4. **Trust Signals** – Loga klientů, počet projektů, roky zkušeností
5. **Clear CTA** – Ne "Kontakt", ale "Pojďme vytvořit příběh" nebo "Spočítat cenu videa"

