# Ardentax Learning Centre

A small, static React video library for the tutorial files in `Ardentax Tutorials/`.

## Run locally

```sh
npm install
npm run dev
```

## Build for hosting

```sh
npm run build
npm run preview
```

Vite serves the existing `Ardentax Tutorials/` directory as the static asset folder and copies it into `dist/` at build time. Source video files are not duplicated in the repository. Upload the contents of `dist/` to any static web host that supports HTTP range requests for video seeking. Large files are requested by the browser player as needed; the app never downloads the whole library up front.

The library is catalogued in `src/App.jsx`. Add an entry there when a new video is added to `Ardentax Tutorials/`. Reading progress is stored locally in the visitor's browser.
