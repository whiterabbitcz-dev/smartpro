# Smart-Pro Portfolio Website

> Moderní portfolio web pro video produkční společnost postavený na Astro + Decap CMS + Tailwind CSS

![Smart-Pro](https://img.shields.io/badge/Astro-4.0-FF5D01?style=flat&logo=astro)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat&logo=tailwind-css)
![Decap CMS](https://img.shields.io/badge/Decap_CMS-3.1-00C7B7?style=flat)

---

## 📋 Obsah

- [O projektu](#o-projektu)
- [Technologie](#technologie)
- [Instalace](#instalace)
- [Struktura projektu](#struktura-projektu)
- [Decap CMS](#decap-cms)
- [Development](#development)
- [Deployment](#deployment)
- [Dokumentace](#dokumentace)

---

## 🎯 O projektu

Redesign webu [smart-pro.cz](https://www.smart-pro.cz/) – video produkční společnosti specializující se na:
- 🎬 Promo videa & TV spoty
- 🎉 Event videa
- 📡 Livestreaming
- 🥽 VR & 360° video
- ✨ Animace & postprodukce

### Klíčové vlastnosti
- ⚡ **Bleskově rychlý** – Astro SSG, Lite Video Embeds
- 🎨 **Dark Mode design** – Moderní kreativní vibe
- 📱 **Plně responsive** – Desktop, tablet, mobil
- 🖼️ **Vizuální storytelling** – Video-first přístup
- ✏️ **Snadná správa** – Decap CMS pro klienta
- 🔍 **SEO optimalizované** – Meta tags, strukturovaná data

---

## 🛠️ Technologie

### Core Stack
- **[Astro 4.0](https://astro.build/)** – Static Site Generator
- **[Tailwind CSS 3.4](https://tailwindcss.com/)** – Utility-first CSS
- **[Decap CMS 3.1](https://decapcms.org/)** – Git-based CMS
- **TypeScript** – Type safety

### Integrace
- **@astrojs/mdx** – MDX content
- **@astrojs/tailwind** – Tailwind integration
- **Lite YouTube/Vimeo Embed** – Performance optimalizace

---

## 🚀 Instalace

### Požadavky
- Node.js 18+ nebo 20+
- npm, pnpm, nebo yarn

### Krok 1: Naklonovat repo (nebo použít tento adresář)
```bash
cd /Users/martinsvoboda/Desktop/smartpro
```

### Krok 2: Instalace závislostí
```bash
npm install
# nebo
pnpm install
# nebo
yarn install
```

### Krok 3: Spustit development server
```bash
npm run dev
```

Web běží na: **http://localhost:4321**

### Krok 4: Spustit Decap CMS admin (lokálně)
V jiném terminálu:
```bash
npx decap-server
```

Decap CMS admin běží na: **http://localhost:4321/admin**

---

## 📁 Struktura projektu

```
smartpro/
├── public/
│   ├── admin/                  # Decap CMS admin panel
│   │   ├── config.yml         # CMS konfigurace
│   │   └── index.html
│   ├── uploads/               # Media soubory (z CMS)
│   ├── hero-showreel.mp4      # Hero video
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── LiteYouTube.astro  # Lazy YouTube embed
│   │   ├── LiteVimeo.astro    # Lazy Vimeo embed
│   │   └── ProjectCard.astro  # Portfolio card
│   ├── content/
│   │   ├── projects/          # Portfolio projekty
│   │   ├── team/              # Tým
│   │   ├── clients/           # Klienti (loga)
│   │   ├── services/          # Služby
│   │   ├── settings/          # Globální nastavení
│   │   └── config.ts          # Content collections schema
│   ├── layouts/
│   │   └── BaseLayout.astro   # Hlavní layout
│   └── pages/
│       └── index.astro        # Homepage
├── INFORMATION_ARCHITECTURE.md  # Sitemap & IA
├── UX_WIREFRAME_HOMEPAGE.md    # UX/UI wireframes
├── CONTENT_MICROCOPY.md        # Content návrhy
├── TECHNICAL_RECOMMENDATIONS.md # Performance guide
├── astro.config.mjs
├── tailwind.config.mjs
└── package.json
```

---

## ✏️ Decap CMS

### Přístup k CMS
- **URL**: `https://vas-web.com/admin`
- **Auth**: Git Gateway (Netlify Identity) nebo lokálně přes `decap-server`

### Kolekce (Collections)

#### 1. Projects (Portfolio)
```yaml
fields:
  - Název projektu
  - Klient
  - Thumbnail + Preview GIF/WebP
  - Video URL (YouTube/Vimeo)
  - Kategorie (Promo, Event, Stream, VR, Animation, Corporate)
  - Featured (zobrazit na homepage?)
  - Case Study (Challenge, Solution, Results)
  - Technické detaily
```

#### 2. Team (Tým)
```yaml
fields:
  - Jméno
  - Role (DOP, Střihač, Producent...)
  - Fotka
  - Bio
  - LinkedIn, Instagram
```

#### 3. Clients (Klienti)
```yaml
fields:
  - Jméno klienta
  - Logo (SVG/PNG)
  - Website
  - Featured (zobrazit na homepage?)
```

#### 4. Services (Služby)
```yaml
fields:
  - Název služby
  - Ikona/Emoji
  - Krátký popis + Detailní popis
  - Klíčové výhody (bullet points)
```

#### 5. Settings (Nastavení)
- **General**: Email, telefon, social media, hero video
- **Homepage**: Headline, CTA texty, statistiky

### Jak přidat nový projekt
1. Otevřít `/admin` v prohlížeči
2. Kliknout na "Portfolio / Projekty"
3. Kliknout "New Project"
4. Vyplnit formulář:
   - Nahrát thumbnail (16:9, min. 1920x1080px)
   - Volitelně nahrát preview GIF/WebP pro hover efekt
   - Zadat YouTube/Vimeo URL + extrahovat ID
   - Vybrat kategorie
   - Zaškrtnout "Featured" pokud chcete na homepage
5. Uložit – automaticky se vytvoří commit do Gitu

---

## 🖥️ Development

### Dostupné příkazy

```bash
# Development server (hot reload)
npm run dev

# Build pro produkci
npm run build

# Preview produkčního buildu
npm run preview

# Decap CMS lokální backend
npx decap-server
```

### Přidání nového obsahu programaticky

#### Vytvořit nový projekt
```bash
# Vytvořit soubor: src/content/projects/2024-12-my-project.mdx
```

```mdx
---
title: "Promo spot pro XY Brand"
client: "XY Brand"
publishedDate: 2024-12-01
thumbnail: ./thumbnail.jpg
previewMedia: ./preview.webp
videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
videoId: "dQw4w9WgXcQ"
videoPlatform: "youtube"
categories: ["promo", "corporate"]
industry: "tech"
featured: true
featuredOrder: 1
excerpt: "Dynamický promo spot pro tech startup, který dosáhl 1M+ views za první týden."
challenge: "Zaujmout tech-savvy publikum na sociálních sítích."
solution: "Použili jsme rychlý střih, moderní grafiku a catchy hudbu."
results: "1M+ views za 7 dní, 15% conversion rate."
---

# Full case study zde (markdown)

Lorem ipsum...
```

---

## 🎨 Styling & Design

### Barvy (Dark Mode)
```css
Background Primary:   #0a0a0a (dark-900)
Background Secondary: #141414 (dark-800)
Background Tertiary:  #1f1f1f (dark-700)
Accent:               #ff6b35
Text Primary:         #ffffff (95% opacity)
Text Secondary:       #ffffff (70% opacity)
```

### Typografie
- **Display/Headings**: Outfit (Google Fonts)
- **Body**: Inter (Google Fonts)

### Tailwind Custom Classes
```astro
<!-- Buttons -->
<button class="btn-primary">Začít projekt</button>
<button class="btn-secondary">Outline button</button>

<!-- Nav Links -->
<a href="/portfolio" class="nav-link">Portfolio</a>
```

---

## 📦 Deployment

### Doporučené platformy

#### 1. Netlify (Doporučeno pro Decap CMS)
```bash
# Instalace Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

**Netlify konfigurace**:
```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

#### 2. Vercel
```bash
# Instalace Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

#### 3. Cloudflare Pages
- Connect GitHub repo
- Build command: `npm run build`
- Build output: `dist`

### Git Gateway setup (pro Decap CMS)
1. Jít na Netlify Dashboard → Site Settings → Identity
2. Enable Git Gateway
3. Enable Identity (pro authentication)
4. Invite users → Pošlete pozvánky klientovi

---

## ⚡ Performance Optimalizace

### Implementované optimalizace
- ✅ **Lite YouTube/Vimeo Embed** – 70% rychlejší načítání
- ✅ **Image Optimization** – WebP, responsive images
- ✅ **Lazy Loading** – Videos, images, preview GIFs
- ✅ **Preconnect** – Google Fonts, CDN resources
- ✅ **Minimal JavaScript** – Pouze nutný JS

### Target Lighthouse Score
- Performance: 90+
- Accessibility: 95+
- Best Practices: 90+
- SEO: 100

Více v: [TECHNICAL_RECOMMENDATIONS.md](./TECHNICAL_RECOMMENDATIONS.md)

---

## 📚 Dokumentace

### Soubory v projektu
- **[INFORMATION_ARCHITECTURE.md](./INFORMATION_ARCHITECTURE.md)** – Sitemap, user flows, kategorie
- **[UX_WIREFRAME_HOMEPAGE.md](./UX_WIREFRAME_HOMEPAGE.md)** – Wireframe popis, dark mode design
- **[CONTENT_MICROCOPY.md](./CONTENT_MICROCOPY.md)** – Headline návrhy, CTA texty, tone of voice
- **[TECHNICAL_RECOMMENDATIONS.md](./TECHNICAL_RECOMMENDATIONS.md)** – Video performance, FFmpeg guide

### Externí dokumentace
- [Astro Docs](https://docs.astro.build/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Decap CMS Docs](https://decapcms.org/docs/)

---

## 🤝 Kontakt

**Web**: https://www.smart-pro.cz  
**Email**: info@smart-pro.cz  
**Developer**: Martin Svoboda

---

## 📄 License

© 2024 Smart-Pro. Všechna práva vyhrazena.

---

## 🎉 Další kroky

### Po instalaci:
1. ✅ Nahradit placeholder videa a obrázky reálnými
2. ✅ Vytvořit projekty v Decap CMS (`/admin`)
3. ✅ Nahrát loga klientů
4. ✅ Upravit kontaktní informace v Settings
5. ✅ Nakonfigurovat Git Gateway (Netlify Identity)
6. ✅ Deploy na Netlify/Vercel

### Budoucí vylepšení:
- [ ] Filtrovatelné portfolio (client-side filtr)
- [ ] Kalkulačka ceny videa (multi-step form)
- [ ] Blog / Case Studies sekce
- [ ] Multi-language (CS/EN)
- [ ] Google Analytics / Plausible
- [ ] Contact form s Netlify Forms nebo emailem

---

**Vytvořeno s ❤️ pomocí Astro, Tailwind a Decap CMS**

