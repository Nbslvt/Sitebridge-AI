# SiteBridge AI — Embedded Intelligence Webpage

Produktionsreifes React-, TypeScript- und Vite-Webprojekt für **SiteBridge AI** (DSGVO-konforme Embedded Intelligence für Tankstellen & Petrochemie), vorbereitet für das Publishing über **GitHub Pages**.

## Lokale Entwicklung

```bash
npm install
npm run dev
```

## Produktions-Build

```bash
npm run build
```

Die statischen Dateien werden nach `dist/` erzeugt und verwenden relative Pfade (`base: './'`), sodass die Website sowohl auf einer eigenen Domain als auch unter einem GitHub-Pages-Unterpfad (`https://<username>.github.io/<repository>/`) funktioniert.

## Enthaltene Einsatz-Aufnahmen (`public/assets/`)

- `public/assets/frame-00-10.jpg`
- `public/assets/frame-00-20.jpg`
- `public/assets/frame-00-35.jpg`
- `public/assets/frame-00-48.jpg`
- `public/assets/frame-01-10.jpg`

## GitHub Pages Publishing

Das Repository enthält den Workflow `.github/workflows/deploy.yml`. Nach dem Push auf `main` unter **Settings → Pages → Source: GitHub Actions** aktivieren – die Seite wird anschließend automatisch gebaut und veröffentlicht.
