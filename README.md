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

- **Content**: All resume content is located in the `data/` directory at the project root. 
- **Example Data**: The project comes with example content files named `*.example.yml`.
- **Custom Data**: To use your own data, create files without the `.example` suffix (e.g., `contact.yml` instead of `contact.example.yml`) in the `data/` directory. The application will automatically prioritize your custom files over the example ones.
- **Layout**: You can switch between `classic` and `professional` layouts by changing the `layout` key in `data/sections.yml`. 
- **Dynamic Switch**: When running in development mode, you'll see a button to toggle between layouts in the browser.

### Managing Multiple Profiles

To manage resumes for different people:
1. Create a new folder (e.g., `profiles/john-doe/`).
2. Copy the contents of the root `data/` into the new folder or create new files following the naming convention.
3. Update the `data` symlink or the `@data` alias in `vite.config.js` to point to the desired profile folder.

```bash
# Example using symbolic links (macOS/Linux)
ln -sfn profiles/john-doe data
```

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

```sh
pnpm build
```

### Export to PDF

The PDF exporter uses Playwright to open the running Vite app and print it to a role-named PDF in `output/`.

Start the app in one terminal and keep it running:

```sh
pnpm dev
```

Then export the PDF from a second terminal:

```sh
pnpm export:pdf
```

The script looks for the local app on common Vite ports, including `5173` and `4173`. The exported PDF will be saved in the `output/` directory using the hyphenated role title from `data/header.yml`, such as `output/senior-software-engineer.pdf`.

You can pass the layout and page size as positional arguments:

```sh
pnpm export:pdf -- classic A4
pnpm export:pdf -- professional A4
pnpm export:pdf -- ats Letter
```

You can also override the displayed role title and output filename for a single export:

```sh
pnpm export:pdf -- --role "Staff Frontend Engineer"
pnpm export:pdf -- --layout professional --format A4 --role "Engineering Manager"
```

To generate multiple role-targeted CVs in one run, pass each role name to the batch script:

```sh
pnpm export:pdf:roles -- "Staff Frontend Engineer" "Engineering Manager" "Technical Lead"
```

If PDF export fails:

- `Executable doesn't exist` or a Chromium launch error: run `pnpm exec playwright install chromium`.
- Missing Linux libraries: run `pnpm exec playwright install --with-deps chromium`.
- `Could not connect to any local dev server ports`: make sure `pnpm dev` is still running in another terminal.
