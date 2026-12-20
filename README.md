# M. Haris – Signature Portfolio Website

A simple static website (HTML + CSS + JS). No build step, so it deploys to Vercel for free in a couple of minutes.

## Files
- `index.html` – all page text (hero, packages, FAQ, links)
- `styles.css` – colours and layout (forest green / sage / cream / gold)
- `script.js` – your portfolio list (edit the `works` list at the top)
- `images/` – portfolio images (signatures, paper concept photos, brand mockups)

## Add your signatures
1. Save the new image (PNG or JPG) into `images/`.
2. Open `script.js` and add a line to the `works` list with the file name, title, label and category.
3. Remove a line to hide an item.

## Deploy to Vercel (free)

### Option A – via GitHub (recommended, easy updates)
1. Create a free account at https://github.com
2. Click **New repository** → name it `mharis-signatures` → Create.
3. Click **"uploading an existing file"** and drag in everything from this folder (index.html, styles.css, script.js, README.md and the images folder). Click **Commit changes**.
4. Go to https://vercel.com/new → **Import** your `mharis-signatures` repo.
5. Framework Preset: **Other**. Leave everything else as default. Click **Deploy**.
6. Your site goes live at something like `mharis-signatures.vercel.app`.

Any time you upload new images or edit files on GitHub, Vercel updates the site automatically.

### Option B – Vercel CLI
```
npm i -g vercel
cd mharis-signatures
vercel        # follow prompts
vercel --prod # publish
```

## Custom domain (optional)
In Vercel: Project → Settings → Domains → add your domain and follow the DNS steps.
