# v-resume

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Usage

### Content and Layout

- **Content**: All resume content is located in `src/content/`. You can edit the `.yml` and `.md` files to update your personal information, experience, and skills.
- **Layout**: You can switch between `classic` and `professional` layouts by changing the `layout` key in `src/content/sections.yml`. 
- **Dynamic Switch**: When running in development mode, you'll see a button to toggle between layouts in the browser (this button won't appear on the printed PDF).

### Managing Multiple Profiles

To manage resumes for different people:
1. Create a new folder under `src/content/` (e.g., `src/content/john-doe/`).
2. Copy the contents of the root `src/content/` into the new folder.
3. Update `src/App.vue` imports to point to the desired profile folder, or use symbolic links to swap between content sets.

```bash
# Example using symbolic links (macOS/Linux)
ln -sfn src/content/john-doe src/content/active
```
Then update `App.vue` to import from `./content/active/...`.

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
