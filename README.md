# v-resume

A simple, customizable, and print-ready resume builder built with Vue 3, Vite, and Tailwind CSS. Manage your resume content in YAML files and export it to a high-quality PDF.

## Features

- **YAML-driven content**: Keep your resume data separate from the presentation.
- **Multiple Layouts**: Switch between different layouts (e.g., `classic`, `professional`) easily.
- **Print-ready**: Optimized for printing and PDF generation.
- **Profile management**: Easily manage multiple resume profiles.
- **Live Preview**: Hot-reload during development for instant feedback.
- **Tailwind CSS**: Easy to customize styling and colors.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Prerequisites

- Node.js `22.18.0` or newer in the supported range from `package.json`.
- `pnpm`. This repo includes a `pnpm-lock.yaml`, so use pnpm to keep installs reproducible.
- Playwright's Chromium browser binary for PDF export.

If you use Corepack:

```sh
corepack enable
```

## Usage

### Content and Layout

- **Content**: Resume content is loaded from every project-root directory whose name ends in `data`, such as `data/`, `example-data/`, or `frontend-data/`.
- **Role Names**: Each data directory must include a `header.yml` with a `title`. The PDF exporter uses that title for the rendered role and output filename.
- **Layout**: Each data directory controls its layouts through its own `sections.yml`.
- **Dynamic Switch**: When running in development mode, you'll see a button to toggle between layouts in the browser.

### Managing Multiple Profiles

To manage multiple resumes or role-targeted CVs, create another root-level directory ending in `data` and add the same YAML files used by `example-data/`. For example, `product-data/header.yml` and `platform-data/header.yml` will both be discovered automatically.

## Project Setup

```sh
pnpm install
```

Install the browser binary used by the PDF exporter:

```sh
pnpm exec playwright install chromium
```

On Linux, Playwright may also need OS packages. If Chromium fails to launch because system libraries are missing, run:

```sh
pnpm exec playwright install --with-deps chromium
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Compile and Minify for Production

`pnpm build` runs TypeScript checks first, builds the Vite app, and emits the Node PDF exporter into `dist/scripts/`.

```sh
pnpm build
```

### Type Check

```sh
pnpm typecheck
```

### Export to PDF

The PDF exporter uses Playwright to open the running Vite app and print every discovered `*data` directory to a role-named PDF in `output/`.

Start the app in one terminal and keep it running:

```sh
pnpm dev
```

Then export the PDF from a second terminal:

```sh
pnpm export:pdf
```

`pnpm export:pdf` runs `pnpm build` first, then executes the compiled exporter from `dist/scripts/export-pdf.js`.

The script looks for the local app on common Vite ports, including `5173` and `4173`. Each exported PDF will be saved in the `output/` directory using the hyphenated role title from that directory's `header.yml`, such as `output/senior-software-engineer.pdf`.

You can pass the layout and page size as positional arguments:

```sh
pnpm export:pdf -- classic A4
pnpm export:pdf -- professional A4
pnpm export:pdf -- ats Letter
```

For each discovered directory, the role title is read from that directory's `header.yml`. If two directories use the same title, the exporter appends a numeric suffix to keep both PDFs.

If PDF export fails:

- `Executable doesn't exist` or a Chromium launch error: run `pnpm exec playwright install chromium`.
- Missing Linux libraries: run `pnpm exec playwright install --with-deps chromium`.
- `Could not connect to any local dev server ports`: make sure `pnpm dev` is still running in another terminal.
