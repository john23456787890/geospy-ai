# 🌍 GeoSpy AI

AI-powered geolocation — drop an image or describe a scene and find out where on Earth it is.

**Stack:** React + Vite · Supabase Auth (Google OAuth) · Anthropic API · Netlify

---

## 🚀 Deploy in 5 steps

### 1 — Create a Supabase project
1. Go to [supabase.com](https://supabase.com) → **New Project**
2. After it's ready: **Settings → API** → copy **Project URL** and **anon public key**

### 2 — Enable Google OAuth in Supabase
1. **Authentication → Providers → Google → Enable**
2. Get credentials from [console.cloud.google.com](https://console.cloud.google.com):
   - APIs & Services → Credentials → **Create OAuth 2.0 Client ID** (Web application)
   - Authorized redirect URI: `https://<your-project-id>.supabase.co/auth/v1/callback`
3. Paste **Client ID** + **Client Secret** into Supabase → Save

### 3 — Get an Anthropic API key
- [console.anthropic.com](https://console.anthropic.com) → API Keys → **Create Key**

### 4 — Deploy to Netlify
1. Push this repo to GitHub
2. [netlify.com](https://netlify.com) → **Add new site → Import from GitHub**
3. Build settings (auto-detected):
   - Build command: `npm run build`
   - Publish directory: `dist`
4. **Site Settings → Environment Variables** — add:

| Variable | Value |
|---|---|
| `VITE_SUPABASE_URL` | Your Supabase Project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon key |
| `VITE_ANTHROPIC_API_KEY` | Your Anthropic API key |

5. **Deploy site** ✓

### 5 — Add your Netlify URL to Supabase & Google
After Netlify gives you a URL (e.g. `https://geospy-ai.netlify.app`):

**Supabase → Authentication → URL Configuration:**
- Site URL: `https://your-site.netlify.app`
- Redirect URLs: `https://your-site.netlify.app`

**Google Cloud Console → OAuth Client:**
- Authorized JavaScript origins: `https://your-site.netlify.app`

---

## 💻 Local development

```bash
npm install
cp .env.example .env.local   # fill in your values
npm run dev
```

For local OAuth, also add `http://localhost:5173` to:
- Supabase → Redirect URLs
- Google Console → Authorized JavaScript origins

---

## 📁 Project structure

```
geospy/
├── index.html
├── vite.config.js
├── netlify.toml              # SPA redirect rule
├── .env.example
└── src/
    ├── main.jsx
    ├── App.jsx               # auth state + routing
    ├── index.css             # global styles + CSS vars
    ├── supabase.js           # Supabase client
    └── components/
        ├── SignIn.jsx        # Google OAuth button
        ├── SignIn.module.css
        ├── Navbar.jsx        # avatar, history toggle, profile dropdown
        ├── Navbar.module.css
        ├── HistoryPanel.jsx  # saved search history
        ├── HistoryPanel.module.css
        ├── GeoSpy.jsx        # main analyser UI
        └── GeoSpy.module.css
```

---

## ⚠️ Security note
`VITE_ANTHROPIC_API_KEY` is exposed to the browser. Fine for personal/demo use.
For a public production site, proxy the Anthropic call through a **Netlify Function** to keep the key server-side.
