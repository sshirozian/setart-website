# SetArt Website

Marketing site for SetArt's personalized embroidery orders and live embroidery events. Plain HTML/CSS/JS, no build step.

## Pages

- `index.html` — landing page
- `personalized-embroidery.html` — info + order link (Google Form)
- `live-embroidery.html` — offering, terms & conditions, intake form link (Google Form)

## Before publishing

1. **Logo** — drop your logo file in `assets/` (e.g. `assets/logo.png`), then in each HTML file replace:
   ```html
   <span class="brand-wordmark">SetArt</span>
   ```
   with:
   ```html
   <img src="assets/logo.png" alt="SetArt">
   ```
2. **Google Forms** — once you have the forms, paste their URLs into `js/config.js`:
   ```js
   const SETART_CONFIG = {
     personalizedEmbroideryFormUrl: "https://forms.gle/your-form-id",
     liveEmbroideryIntakeFormUrl: "https://forms.gle/your-other-form-id",
   };
   ```
   The buttons on both pages will automatically go live once these are filled in — until then they show "Coming Soon".
3. **Terms & Conditions** — the text on the Live Embroidery page is a draft placeholder. Review/edit it in `live-embroidery.html` before publishing.

## Previewing locally

Just open `index.html` in a browser, or run a local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Hosting on GitHub Pages

1. Create a new repo on GitHub (e.g. `setart-website`) under your account.
2. From this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial SetArt website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/setart-website.git
   git push -u origin main
   ```
3. On GitHub: repo **Settings → Pages → Source**, select the `main` branch and `/ (root)` folder, then save.
4. Your site will be live at `https://<your-username>.github.io/setart-website/`.

When you're ready to move to a custom domain, add a `CNAME` file with your domain name and update your domain's DNS to point at GitHub Pages.
