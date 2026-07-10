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
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Export to PDF

Generate a PDF version of your resume:

```sh
npm run export:pdf
```

The exported PDF will be saved in the `output/` directory.
