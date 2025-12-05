# 🚀 Quick Start Guide – Smart-Pro Portfolio

Tento návod vás provede od čisté instalace po plně funkční web během **10 minut**.

---

## ⚡ Rychlý start (3 kroky)

### 1. Instalace
```bash
cd /Users/martinsvoboda/Desktop/smartpro
npm install
```

### 2. Spustit development server
```bash
npm run dev
```

→ Web běží na: **http://localhost:4321**

### 3. Spustit CMS admin (v novém terminálu)
```bash
npx decap-server
```

→ CMS admin na: **http://localhost:4321/admin**

---

## 📝 Co dělat jako první?

### ✅ Krok 1: Upravit základní informace
1. Otevřít `http://localhost:4321/admin`
2. Jít do **"Nastavení webu"** → **"Globální nastavení"**
3. Upravit:
   - Email
   - Telefon
   - Adresa
   - Social media linky

### ✅ Krok 2: Nahrát hero video
1. Získat vaše nejlepší showreel video (MP4, max 30s)
2. Optimalizovat pomocí FFmpeg (viz níže)
3. Nahrát do `/public/hero-showreel.mp4`
4. Vytvořit poster image → `/public/hero-poster.jpg`

**Optimalizace videa:**
```bash
ffmpeg -i showreel.mp4 \
  -vf "scale=1920:1080" \
  -c:v libx264 \
  -preset slow \
  -crf 22 \
  -movflags +faststart \
  -an \
  public/hero-showreel.mp4
```

### ✅ Krok 3: Přidat první projekt
1. V CMS admin → **"Portfolio / Projekty"** → **"New Project"**
2. Vyplnit:
   - Název projektu: "Promo spot pro XY"
   - Klient: "XY Brand"
   - Nahrát thumbnail (16:9, min. 1920x1080px)
   - Video URL: `https://www.youtube.com/watch?v=...`
   - Video ID: Extrahovat ID z URL (např. `dQw4w9WgXcQ`)
   - Kategorie: Vybrat (Promo, Event, atd.)
   - Excerpt: Krátký popis (1-2 věty)
   - ✅ Zaškrtnout **"Featured"** (zobrazí se na homepage)
3. Kliknout **"Publish"**

### ✅ Krok 4: Nahrát loga klientů
1. V CMS admin → **"Klienti"** → **"New Client"**
2. Vyplnit:
   - Jméno klienta: "Coca-Cola"
   - Logo: Nahrát PNG/SVG (transparentní pozadí)
   - Website: `https://www.coca-cola.com`
   - ✅ Zaškrtnout **"Zobrazit na homepage?"**
3. Opakovat pro každého klienta

---

## 🎨 Přizpůsobení designu

### Změnit barvy
Otevřít `tailwind.config.mjs`:

```javascript
colors: {
  accent: {
    500: '#ff6b35',  // Změnit na vaši brand barvu
    600: '#e65a2a',
  }
}
```

### Změnit fonty
V `src/layouts/BaseLayout.astro` najít sekci `<head>`:

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;600;700;800&display=swap" rel="stylesheet" />
```

Nahradit Inter/Outfit jinými Google Fonts.

Pak v `tailwind.config.mjs`:
```javascript
fontFamily: {
  sans: ['VašFont', 'system-ui', 'sans-serif'],
  display: ['VášDisplayFont', 'sans-serif'],
}
```

### Změnit texty na homepage
V CMS admin → **"Nastavení webu"** → **"Homepage Content"**

Nebo přímo v souboru: `src/content/settings/homepage.json`

---

## 🎬 Jak vyextrahovat video ID?

### YouTube
URL: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`  
→ ID: `dQw4w9WgXcQ` (vše za `?v=`)

URL: `https://youtu.be/dQw4w9WgXcQ`  
→ ID: `dQw4w9WgXcQ` (vše za `/`)

### Vimeo
URL: `https://vimeo.com/123456789`  
→ ID: `123456789` (číslo za `/`)

---

## 🖼️ Jak vytvořit preview GIF/WebP?

Pro hover efekt v portfolio grid:

### Varianta A: Animated WebP (doporučeno)
```bash
# Vytvořit 3s preview z videa (10 fps)
ffmpeg -i video.mp4 -ss 00:00:05 -t 3 -vf "fps=10,scale=800:-1" preview.webp
```

**Výhoda**: Malá velikost (50-150 KB), dobrá kvalita

### Varianta B: GIF
```bash
# Vytvořit GIF
ffmpeg -i video.mp4 -ss 00:00:05 -t 3 -vf "fps=10,scale=800:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse" preview.gif

# Komprese
gifsicle -O3 --lossy=80 -o preview-compressed.gif preview.gif
```

**Výhoda**: Univerzální podpora (i starší browsery)

Pak v CMS při přidávání projektu nahrát jako **"Preview GIF/WebP"**.

---

## 🚢 Deployment (Netlify)

### 1. Push na GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/username/smartpro.git
git push -u origin main
```

### 2. Deploy na Netlify
1. Jít na [app.netlify.com](https://app.netlify.com/)
2. Kliknout **"Add new site"** → **"Import from Git"**
3. Vybrat GitHub repo
4. Nastavení:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Kliknout **"Deploy site"**

### 3. Nastavit Decap CMS auth
1. Netlify Dashboard → **Site settings** → **Identity**
2. Kliknout **"Enable Identity"**
3. Scroll dolů → **Services** → **Git Gateway** → **"Enable Git Gateway"**
4. Jít do **Identity** → **"Invite users"**
5. Poslat invite email klientovi/sobě

### 4. První login do CMS
1. Otevřít `https://vase-web.netlify.app/admin`
2. Kliknout **"Login with Netlify Identity"**
3. Otevřít invite email → nastavit heslo
4. Přihlásit se

→ Hotovo! Můžete spravovat obsah přes CMS.

---

## 🐛 Troubleshooting

### "Module not found" chyba
```bash
rm -rf node_modules package-lock.json
npm install
```

### Decap CMS neukazuje projekty
- Ujistit se, že soubory jsou v `/src/content/projects/`
- Zkontrolovat že mají správný frontmatter (title, client, atd.)
- Restartovat dev server (`Ctrl+C` a znovu `npm run dev`)

### Video se nenačítá
- Zkontrolovat cestu k souboru (`/public/hero-showreel.mp4`)
- Zkontrolovat že video má `-movflags +faststart` (FFmpeg flag)
- Zkusit menší video (max 10 MB)

### CMS admin nefunguje lokálně
- Ujistit se, že `decap-server` běží v jiném terminálu
- Port 8081 nesmí být obsazený
- V `config.yml` musí být: `local_backend: true`

---

## 📚 Další zdroje

- **README.md** – Kompletní dokumentace projektu
- **INFORMATION_ARCHITECTURE.md** – Sitemap & struktura
- **UX_WIREFRAME_HOMEPAGE.md** – Design specifikace
- **CONTENT_MICROCOPY.md** – Content návrhy
- **TECHNICAL_RECOMMENDATIONS.md** – Performance optimalizace

---

## 💡 Tipy & Triky

### Rychlé preview v produkčním módu
```bash
npm run build
npm run preview
```

### Přidat Google Analytics
V `src/layouts/BaseLayout.astro` před `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Otestovat rychlost
```bash
# Lighthouse audit
npx lighthouse http://localhost:4321 --view

# Nebo online:
# https://pagespeed.web.dev/
```

---

## ✅ Checklist před spuštěním

- [ ] Nahraný hero video (`/public/hero-showreel.mp4`)
- [ ] Alespoň 3 projekty v portfoliu (1 featured)
- [ ] Alespoň 5 loga klientů
- [ ] Upravené kontaktní informace (email, telefon)
- [ ] Social media linky
- [ ] Favicon (`/public/favicon.svg`)
- [ ] OG image pro social share (`/public/og-image.jpg`)
- [ ] Google Analytics (volitelné)
- [ ] Testováno na mobilu
- [ ] Lighthouse score 90+

---

**Hodně štěstí! 🚀**

Pokud narazíte na problém, zkontrolujte dokumentaci nebo GitHub Issues.

