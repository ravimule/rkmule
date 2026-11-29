# Ravikiran Mule — personal portfolio

An original, single-page portfolio designed to run entirely on GitHub Pages. It uses no paid services, tracking scripts, stock photography, or copied templates.

## Stack

- React 19 + TypeScript
- Vite 7 for fast local development and static production builds
- Custom CSS for the visual system, responsive layout, and light motion
- GitHub Actions + GitHub Pages for deployment

The design is deliberately image-free: the hero art is built from CSS, and the small `RM` mark is original. This keeps the site distinctive, quick to load, and free of third-party asset licensing concerns.

## Run locally

Prerequisite: Node.js 22 or later is recommended.

```bash
cd ravi-mule-portfolio
npm install
npm run dev
```

Open the local address Vite prints (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The deployable static site is generated in `dist/`. Run `npm run lint` to check the source code. The editable Vite entry page lives in `app/index.html`; the root `index.html` is the built page that GitHub Pages serves.

## Deploy to GitHub Pages

1. Create an empty GitHub repository for this site, or use the repository that currently powers the website.
2. Copy this project's files to that repository (including `.github/workflows/deploy.yml` and `public/CNAME`), then commit and push them to the `main` branch:

   ```bash
   git add .
   git commit -m "Launch redesigned portfolio"
   git push origin main
   ```

3. On GitHub, open the repository’s **Settings → Pages**. Either publishing mode works:
   - **Deploy from a branch** → choose `main` and `/ (root)`. The already-built static files at the root will be served directly.
   - **GitHub Actions** → select this if you prefer the included workflow to build and deploy on every push.
4. Open the repository’s **Actions** tab. The “Deploy portfolio to GitHub Pages” workflow will run after each push; its completed build is also ready if you later switch to GitHub Actions publishing.
5. For the existing custom domain, enter `ravimule.co.in` in **Settings → Pages → Custom domain**, save it, and enable **Enforce HTTPS** once GitHub makes it available. The included `public/CNAME` keeps this setting intact on future deploys.
6. Ensure the domain’s DNS records already point to GitHub Pages. If they need changing, use GitHub’s current custom-domain DNS instructions for your domain provider; do not remove mail-related DNS records.

The Vite configuration uses a relative asset base, so the same build works at both a `username.github.io/repository` URL and a custom domain.

## Content notes / assumptions

The text was retained or carefully condensed from the previous public website. It assumes the following are still correct:

- Name: Ravikiran Ashokrao Mule
- Role: Magento-certified lead engineer
- Location: Pune, Maharashtra, India
- Email: ravimule91@gmail.com
- Current role: Technical Lead at Birlasoft Ltd. (from October 2021)
- Earlier roles: BORN Group, NeoSOFT Technologies, and STW Services LLP

No client projects, employer logos, headshots, résumé PDF, social profiles, testimonials, or numerical project totals are included because no current, publishable source was supplied for them. Add those only after verifying permission and accuracy.

## Common edits

- Change navigation labels, experience, email, and copy in `src/App.tsx`.
- Adjust colors, spacing, responsive behavior, and type in `src/styles.css`.
- To change the domain, edit `public/CNAME` and update the matching value in GitHub Pages settings.

## Accessibility and interaction

The page has semantic landmarks, a keyboard skip link, labelled menu controls, high-contrast focusable actions, responsive navigation, and reduced-motion support. Reveal animations are intentionally subtle and turn off when the visitor requests reduced motion.
