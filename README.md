# Realm — Coming Soon

The "Coming Soon" page for Realm (Real Estate Wealth), built with Next.js.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer (install the "LTS" version). Then, in this folder:

```powershell
npm install      # first time only
npm run dev
```

Open http://localhost:3000 in your browser. The page reloads by itself when a file changes.

## Publish it

```powershell
npm run build
```

This writes the finished site to the `out` folder as plain files. Upload that folder to any web host,
or connect this repository to a host such as Vercel, which runs the build for you.

## Where things are

| File | What it holds |
| --- | --- |
| `app/page.js` | The page: opening screen, background, phone, ticker |
| `app/globals.css` | All colours, sizes and animations |
| `components/Intro.jsx` | The opening logo animation |
| `components/Background.jsx` | Sky, lights, background logo, skyline photo |
| `components/Headline.jsx` | "Coming Soon", built from blocks behind the skyline |
| `components/PhoneScene.jsx` | The phone, its portfolio screen and the floating cards |
| `components/Ticker.jsx` | The strip of phrases along the bottom |
| `components/Motion.jsx` | Fits the page to the window and runs the phone's loop |
| `lib/` | Logo shapes and the block layout of the headline |
| `assets/skyline.webp` | The skyline photograph, with its sky cut away |

Common edits: ticker wording is the list at the top of `components/Ticker.jsx`; colours are the
variables at the top of `app/globals.css`; the headline's bronze is the `hv` gradient in
`components/Headline.jsx`.
