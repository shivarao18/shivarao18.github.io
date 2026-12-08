# Shiva Thummanapalli

Static portfolio for a software engineer with an AI/ML focus. Next.js static export. No server, no tracking, no analytics.

GitHub is the source of truth. The repository is [shivarao18/shivarao18.github.io](https://github.com/shivarao18/shivarao18.github.io). Pushes to `main` publish [https://shivarao18.github.io](https://shivarao18.github.io).

## Local development

```bash
npm install
npm run dev
```

The dev server listens on [http://127.0.0.1:43123](http://127.0.0.1:43123).

Production build:

```bash
npm run build
npx serve out -l 43123
```

`npm run build` writes the static site to `out/`. `npm run check` confirms the content file, the contact email, the LinkedIn URL, the SmartSpend URL, and the resume PDF still agree.

## Edit the content

All copy, metrics, skills, education, and links live in one typed file: [`src/content/site.ts`](src/content/site.ts). Edit that file, commit, and push to `main`. GitHub Actions builds the static export and deploys it. Do not add a second content file. Do not add a second email. Do not add a phone number. Do not add visa status.

The contact email is `shiva.thummanapalli@gmail.com`. Icons and the Open Graph image are regenerated with:

```bash
python3 scripts/generate_assets.py
```

That script needs the Python package `pillow`. `npm run check` needs `pypdf`. The script does not rewrite the resume PDF.

## Links

`SMARTSPEND_REPO_URL` is `https://github.com/shivarao18/SmartSpend`.

`SLM_REPO_URL` is still `"TODO"`. Pages do not turn that constant into a link. Replace it with the real URL when the repository can be shared. Do not guess it.

LinkedIn is `https://www.linkedin.com/in/shivathummanapalli`. The only email is `shiva.thummanapalli@gmail.com`. The public coding-agent repository is `https://github.com/shivarao18/actix_autoGPT`.

## Resume file

The Resume button serves `/Shiva_Thummanapalli_Resume.pdf` from [`public/Shiva_Thummanapalli_Resume.pdf`](public/Shiva_Thummanapalli_Resume.pdf).

That file is the original resume. Keep the filename so existing links still resolve. Do not add the phone number printed on it to any page.

## Deploy

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) runs on every push to `main`. It uses `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages`. Pages → Build and deployment → Source must be GitHub Actions.

This is a user site, so the published URL is the domain root. `basePath` is empty, `trailingSlash` is on, images are unoptimized, and `public/.nojekyll` is copied into `out/` so Pages keeps the `_next` folder.

Open Graph tags use `https://shivarao18.github.io` as `metadataBase` (`SITE_URL` in `src/content/site.ts`).
