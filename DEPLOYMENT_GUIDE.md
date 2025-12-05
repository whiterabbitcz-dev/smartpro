# 🚀 Deployment Guide – Smart-Pro Portfolio

Kompletní průvodce deploymentem projektu na produkci.

---

## 📋 Pre-deployment Checklist

Před deploymentem zkontrolujte:

- [ ] **Hero video** nahráno (`/public/hero-showreel.mp4`)
- [ ] **Alespoň 3 projekty** v portfoliu (1+ featured)
- [ ] **Loga klientů** nahrána (min. 5)
- [ ] **Kontaktní informace** aktualizovány
- [ ] **Social media linky** nastaveny
- [ ] **Favicon** nahrazen (`/public/favicon.svg`)
- [ ] **OG image** pro social share (`/public/og-image.jpg`)
- [ ] **Lighthouse score** 90+ (test lokálně)
- [ ] **Mobile responsive** otestováno
- [ ] **Video embeds** fungují (YouTube/Vimeo IDs správně)

---

## 🌐 Option 1: Netlify (Doporučeno pro Decap CMS)

### Proč Netlify?
- ✅ Snadná integrace s Decap CMS (Git Gateway)
- ✅ Netlify Identity pro authentication
- ✅ Automatické buildy při push do Gitu
- ✅ Free SSL, CDN, forms

### Krok 1: Připravit Git repository
```bash
# Inicializovat Git (pokud ještě není)
git init

# Přidat všechny soubory
git add .

# První commit
git commit -m "Initial commit: Smart-Pro portfolio"

# Vytvořit repo na GitHubu a připojit
git remote add origin https://github.com/USERNAME/smartpro.git
git branch -M main
git push -u origin main
```

### Krok 2: Připojit k Netlify
1. Jít na [app.netlify.com](https://app.netlify.com/)
2. Přihlásit se (nebo vytvořit účet)
3. Kliknout **"Add new site"** → **"Import an existing project"**
4. Vybrat **GitHub** (autorizovat přístup)
5. Vybrat repository `smartpro`
6. Build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: 20
7. Kliknout **"Deploy site"**

→ První deploy trvá 2-3 minuty.

### Krok 3: Nastavit custom doménu (volitelné)
1. V Netlify Dashboard → **Domain settings**
2. Kliknout **"Add custom domain"**
3. Zadat doménu (např. `smart-pro.cz`)
4. Následovat instrukce pro DNS nastavení:
   - **A Record**: `75.2.60.5`
   - **CNAME**: `your-site.netlify.app`
5. Netlify automaticky aktivuje SSL (Let's Encrypt)

### Krok 4: Nastavit Decap CMS authentication

#### 4a. Enable Netlify Identity
1. V Netlify Dashboard → **Site settings** → **Identity**
2. Kliknout **"Enable Identity"**
3. Scroll dolů → **Registration preferences** → **"Invite only"** (doporučeno)

#### 4b. Enable Git Gateway
1. V **Identity** → **Services** → **Git Gateway**
2. Kliknout **"Enable Git Gateway"**
3. Vybrat **"Use Netlify Identity"**

#### 4c. Pozvat uživatele
1. V Netlify Dashboard → **Identity** → **"Invite users"**
2. Zadat email klienta (nebo váš)
3. Odeslat pozvánku

#### 4d. První login
1. Otevřít invite email
2. Kliknout na odkaz
3. Nastavit heslo
4. Jít na `https://vase-web.netlify.app/admin`
5. Kliknout **"Login with Netlify Identity"**
6. Přihlásit se

→ Hotovo! Můžete spravovat obsah přes CMS.

### Krok 5: Nastavit automatické deploye
Netlify automaticky builduje při každém push do `main` branche:

```bash
# Lokální změny
git add .
git commit -m "Update content"
git push

# Netlify automaticky spustí build
```

---

## ☁️ Option 2: Vercel

### Krok 1: Připravit Git repository
(Stejné jako u Netlify výše)

### Krok 2: Deploy na Vercel
1. Jít na [vercel.com](https://vercel.com/)
2. Kliknout **"Add New"** → **"Project"**
3. Importovat Git repository
4. Framework preset: **Astro** (automaticky detekuje)
5. Build settings (default jsou OK):
   - **Build command**: `npm run build`
   - **Output directory**: `dist`
6. Kliknout **"Deploy"**

### Krok 3: Custom doména
1. V Vercel Dashboard → **Domains**
2. Přidat doménu
3. Nastavit DNS (Vercel poskytne instrukce)

### ⚠️ Poznámka k Decap CMS na Vercelu
Vercel nemá vestavěný Git Gateway jako Netlify. Možnosti:
- **Option A**: Použít Netlify Identity i na Vercelu (nastavit Netlify účet jen pro Identity)
- **Option B**: Použít GitHub/GitLab OAuth (složitější setup)

**Doporučení**: Pro Decap CMS použít Netlify.

---

## 🔧 Option 3: Cloudflare Pages

### Výhody
- ⚡ Nejrychlejší CDN
- 💰 Generous free tier
- 🌍 Global edge network

### Deploy
1. Jít na [dash.cloudflare.com](https://dash.cloudflare.com/)
2. **Pages** → **Create a project**
3. Připojit Git repository
4. Build settings:
   - **Build command**: `npm run build`
   - **Build output**: `dist`
   - **Node version**: 20
5. Deploy

### Custom doména
Cloudflare umožňuje přidat doménu přímo v dashboardu (pokud je vaše DNS na Cloudflare).

---

## 🏠 Option 4: Self-hosted (VPS)

Pro pokročilé uživatele s vlastním serverem.

### Požadavky
- Ubuntu/Debian server
- Node.js 20+
- Nginx nebo Caddy

### Krok 1: Build lokálně
```bash
npm run build
# Vytvoří dist/ folder
```

### Krok 2: Upload na server
```bash
# SCP
scp -r dist/ user@server:/var/www/smartpro/

# Nebo rsync
rsync -avz dist/ user@server:/var/www/smartpro/
```

### Krok 3: Nginx konfigurace
```nginx
server {
    listen 80;
    server_name smart-pro.cz www.smart-pro.cz;

    root /var/www/smartpro;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Gzip compression
    gzip on;
    gzip_types text/css application/javascript image/svg+xml;

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|webp)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### Krok 4: SSL (Let's Encrypt)
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d smart-pro.cz -d www.smart-pro.cz
```

---

## 🔄 CI/CD Setup (GitHub Actions)

Pro automatické deploye při push do Gitu.

### `.github/workflows/deploy.yml`
```yaml
name: Deploy to Netlify

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Netlify
        uses: nwtgck/actions-netlify@v2
        with:
          publish-dir: './dist'
          production-deploy: true
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

### Nastavení secrets:
1. GitHub repo → **Settings** → **Secrets and variables** → **Actions**
2. Přidat:
   - `NETLIFY_AUTH_TOKEN` (z Netlify → User Settings → Applications)
   - `NETLIFY_SITE_ID` (z Netlify → Site Settings → Site information)

---

## 📊 Post-deployment Monitoring

### 1. Google Analytics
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

### 2. Plausible Analytics (GDPR-friendly alternativa)
```html
<script defer data-domain="smart-pro.cz" src="https://plausible.io/js/script.js"></script>
```

### 3. Performance monitoring
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [WebPageTest](https://www.webpagetest.org/)
- [GTmetrix](https://gtmetrix.com/)

---

## 🐛 Troubleshooting

### Build fails na Netlify
```bash
# Zkontrolovat Node version
# V Netlify: Site settings → Build & deploy → Environment → Add variable
# NODE_VERSION = 20
```

### 404 na sub-pages po refreshi
→ Netlify/Vercel automaticky řeší redirects. Pokud self-hosted, zkontrolovat Nginx `try_files`.

### Decap CMS neukazuje změny
1. Hard refresh (Ctrl+Shift+R)
2. Zkontrolovat že Git Gateway je enabled
3. Zkontrolovat že branch je `main` (v `config.yml`)

### Slow loading
1. Optimalizovat hero video (FFmpeg, CRF 22)
2. Zkontrolovat že Lite Embeds jsou použité (ne plné iframes)
3. Zkomprimovat obrázky (WebP, < 500 KB)

---

## ✅ Post-launch Checklist

- [ ] **Lighthouse audit** provedena (skóre 90+)
- [ ] **Mobile testing** (iOS Safari, Android Chrome)
- [ ] **Cross-browser testing** (Chrome, Firefox, Safari, Edge)
- [ ] **Forms fungují** (pokud máte kontaktní formulář)
- [ ] **Analytics trackují** (zkontrolovat real-time data)
- [ ] **Social share cards** fungují (otestovat na LinkedIn/Twitter)
- [ ] **Favicon zobrazuje se** (všechny velikosti)
- [ ] **SSL certifikát** aktivní (zámek v prohlížeči)
- [ ] **404 page** vytvořena (volitelné)
- [ ] **Sitemap.xml** generovaná (Astro to dělá automaticky)

---

## 🎉 Gratulujeme!

Váš web je live! 🚀

**Další kroky:**
1. Sdílet web s klienty
2. Přidat do Google Search Console
3. Submit do Czech web directories (pokud relevantní)
4. Pravidelně aktualizovat portfolio přes CMS

---

Potřebujete pomoc? Zkontrolujte [README.md](./README.md) nebo GitHub Issues.

