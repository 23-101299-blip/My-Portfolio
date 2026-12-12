# Aly Gameel — Pixel Portfolio

My UI/UX designer portfolio, themed as a retro pixel game: an intro room scene, a playable start screen, hanging gallery cards you can drag and swing, project details pages with screenshots and walkthrough videos, a formal CV with PDF download, and a contact form.

## View it

Open `index.html` in a browser. It is a single self-contained page (images are embedded). The walkthrough videos load from the `media/` folder, so keep that folder next to `index.html`.

To run it locally with a server, open the folder in VS Code and use **Live Server** on `index.html`.

## Project structure

| Path | What it is |
|---|---|
| `index.html` | The finished website (built file) |
| `media/` | Walkthrough videos for the project details pages |
| `source/index.template.html` | Editable source of the site (HTML, CSS and JavaScript) |
| `source/img/` | Original images used by the site |
| `source/build.py` | Build script: embeds the images into the template and writes the finished page |

## Rebuild after editing

```bash
cd source
python3 build.py
```

This writes `source/export/index.html`. Copy it to the root as `index.html`.

## Pages

Intro room · Start screen and game · Home · About (Quest Log) · Work · Worlds (categories) · Gallery · Project details (one reusable template, loaded by the project's slug, e.g. `#project-flappy-bee`) · Resume / CV · Contact · 404.

## Tech

HTML, CSS and vanilla JavaScript, GSAP ScrollSmoother for smooth scrolling, jsPDF for the CV download, Web Audio for sounds. The previous React version is kept on the `react-version` branch.
