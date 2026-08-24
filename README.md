# Neo S. Chavez — Portfolio

Personal portfolio site. Plain HTML, CSS and JavaScript — no build step, no dependencies.

## Structure

```
index.html                  the whole page
assets/css/style.css        design system, both themes, pixel layer
assets/js/main.js           theme toggle, scroll reveal, cert filter, lightbox
assets/img/                 web-optimised images actually served
  portrait-dark.jpg           shown in dark mode
  portrait-light.jpg          shown in light mode (cross-fades on toggle)
  certs/                      all 13 certificates
dev certificate highlights/ original full-size certificate scans (not served)
dev picture 2x2.jpg         original portrait
dec picture on sunlight.png original portrait
vercel.json                 static hosting config
```

## Run it locally

```bash
python -m http.server 8777
```

Then open <http://127.0.0.1:8777>. Opening `index.html` directly also works.

## Deploy to Vercel (free)

This is a plain static site: **no build command, no framework preset, no environment
variables.** Vercel's free Hobby plan covers it, including HTTPS and a `.vercel.app` domain.

### Step 1 — put the code on GitHub

From this folder:

```bash
git init -b main
git add .
git commit -m "Portfolio site"
```

Create the repo on GitHub (web UI, or `gh repo create`), then:

```bash
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

> Check which account you are pushing as first — `gh auth status`.

### Step 2 — import it on Vercel

1. Go to <https://vercel.com/signup> and sign up **with GitHub** (free, no card).
2. Go to <https://vercel.com/new>.
3. Find this repository in the list and click **Import**.
   If it isn't listed, click *Adjust GitHub App Permissions* and grant access to it.
4. Leave every setting alone:
   - Framework Preset: **Other**
   - Build Command: **empty**
   - Output Directory: **empty**
   - Install Command: **empty**
5. Click **Deploy** and wait ~30 seconds.

You get `https://<project-name>.vercel.app`. Open that on your phone — it is live on the
public internet, no tunnel or local server needed.

### Step 3 — after the first deploy

Update the `og:image` meta tag in `index.html` to the full URL so link previews work when
you share the site in Messenger or on Facebook:

```html
<meta property="og:image" content="https://<project-name>.vercel.app/assets/img/og-card.jpg">
```

Then `git add . && git commit -m "og image" && git push` — Vercel redeploys automatically
on every push to `main`.

### Renaming the URL

Project → **Settings → Domains**. You can change `<project-name>.vercel.app` to any free
subdomain that isn't taken, or attach a custom domain you own.

## Editing content

All copy lives in `index.html`. The things most likely to change:

| What | Where |
|---|---|
| Contact details | the `#contact` section, and the `mailto:` in `assets/js/main.js` |
| Certificates | the `.cert-grid` in the `#certifications` section |
| Experience / education | the `.timeline` in the `#experience` section |
| Skills | the `.cards` in the `#expertise` section |

### Re-optimising images

If you add a new photo, generate a web-sized copy rather than serving the original:

```bash
python -c "from PIL import Image; im=Image.open('new.png').convert('RGB'); im.thumbnail((900,900)); im.save('assets/img/new.jpg','JPEG',quality=86,optimize=True,progressive=True)"
```
