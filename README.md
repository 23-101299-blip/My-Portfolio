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


## Supabase integration

All page content is loaded at runtime from the Supabase project `My Portfolio` through its REST API (publishable key, protected by Row Level Security):

| Table | Used for |
|---|---|
| `categories` | Worlds page, Work filters, gallery category filter |
| `projects`, `project_images`, `project_tools`, `tools` | Work grid, Gallery, Home cards, and the single reusable project-details template (`#project-<slug>`) |
| `experience` | Resume, Home logos |
| `page_sections` | Profile (name, role, bio, contact info), skills, CV |
| `contact_messages` | Contact form submissions (insert-only for visitors) |

- **Dynamic pages:** one project template renders any project by slug; unknown slugs show a 404 screen.
- **Search & filters:** Work page (search, category chips, sort) and Gallery (search + category select).
- **Contact form:** client-side validation (mirrored by database check constraints), honeypot, loading state, success and error messages.
- Images live in `img/` and videos in `media/`; the database stores their relative paths.

## Admin dashboard

`admin/index.html` is the content management dashboard (open `/admin/` on the live site). It uses the same Supabase project as the website.

- **Login:** Supabase Auth (email + password). Admin accounts are created in the Supabase Dashboard and listed in `admin_profiles`; any other account is signed out. The session survives page refreshes, every dashboard page redirects to the login screen when signed out, and the login screen redirects to the dashboard when signed in.
- **Sections:** Overview (statistics), Projects (search, category/status filters, sort, add/edit/delete, thumbnail and gallery uploads, tools), Categories (add/edit/delete, project counts), Experience (add/edit/delete, logo upload), Skills (add/edit/delete/reorder), Messages (read, mark unread/read/archived, delete).
- **Feedback:** required-field and format validation, inline errors, loading states on every save, success/error toasts, confirmation before every delete.
- **Security:** only the publishable key is in the page. Row Level Security lets visitors read published content and send contact messages; insert/update/delete on every table and storage bucket requires `is_admin()`.
