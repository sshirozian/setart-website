# SetArt Website

Marketing site for SetArt's personalized embroidery orders and live embroidery events. Plain HTML/CSS/JS, no build step.

## Pages

- `index.html` — landing page
- `personalized-embroidery.html` — info + order link (Google Form)
- `live-embroidery.html` — offering, real Terms & Conditions, and a native intake form (submits via `mailto:` to `setartdesigns@gmail.com`)

## Content sources

The Live Embroidery page content was pulled directly from:
- `SetArt Pop Up Guide - New.pptx` (offering, how it works, event setup)
- `Live Embroidery T&C.docx` (the Terms & Conditions section)
- `Live Embroidery Intake Form.docx` (the intake form fields)

If any of those source documents change, update `live-embroidery.html` (and `js/intake-form.js` if fields change) to match.

## Before publishing

1. **Logo** — drop your logo file in `assets/` (e.g. `assets/logo.png`), then in each HTML file replace:
   ```html
   <span class="brand-wordmark">SetArt</span>
   ```
   with:
   ```html
   <img src="assets/logo.png" alt="SetArt">
   ```
2. **Personalized embroidery order form** — once you have a Google Form, paste its URL into `js/config.js`:
   ```js
   const SETART_CONFIG = {
     personalizedEmbroideryFormUrl: "https://forms.gle/your-form-id",
   };
   ```
   The "Submit Your Order" button on the Personalized Embroidery page goes live automatically once this is filled in — until then it shows "Coming Soon".
3. **Live embroidery intake form** — this one is a real, working form (no Google Form needed). On submit, it opens the visitor's email client with a pre-filled message addressed to `setartdesigns@gmail.com`. To change the destination email, edit `INTAKE_EMAIL` in `js/intake-form.js`. If you'd rather use a Google Form here instead, swap the `<form id="intakeForm">` block for a CTA button following the same `data-form` pattern used on the Personalized Embroidery page.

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

## Custom domain (setartshop.com)

A `CNAME` file pointing to `setartshop.com` is already in this repo. To finish setup:

1. At your domain registrar, add these DNS records:
   - **A records** for the apex domain (`setartshop.com`) pointing to:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **CNAME record** for `www.setartshop.com` pointing to `sshirozian.github.io`
2. In the GitHub repo's **Settings → Pages**, under "Custom domain," enter `setartshop.com` and save.
3. Wait for DNS to propagate (minutes to a few hours), then enable **Enforce HTTPS** in that same Pages settings page.
