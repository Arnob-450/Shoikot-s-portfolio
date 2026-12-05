# Tafsirul Islam Soykot — Portfolio

A premium dark personal portfolio built with only HTML5, CSS3 and vanilla JavaScript (no frameworks).

```
portfolio/
├── index.html      page structure
├── style.css       all styling (colors are variables at the top)
├── script.js       interactions + editable content (skills, projects, journey)
├── README.md
└── assets/
    ├── profile.jpg   your photo
    ├── project-1..3.jpg  placeholder thumbnails
    └── cv.pdf        ← put your CV here (not included yet)
```

## Run locally (VS Code + Live Server)
1. Install **VS Code** and the **Live Server** extension (Ritwick Dey).
2. `File → Open Folder…` and choose the `portfolio` folder.
3. Right-click `index.html` → **Open with Live Server**. The site opens at `http://127.0.0.1:5500`.

## Add or replace your CV
1. Export your CV as a PDF and name it exactly **`cv.pdf`**.
2. Put it in `portfolio/assets/`, replacing any existing file.
3. Done. No code changes are needed.

Until the file exists, clicking **Download CV** shows a friendly message instead of a broken download. To use a different path, change `CV_PATH` in `script.js` and the `href` of the `data-cv` button in `index.html`.

## Replace your photo
Replace `assets/profile.jpg` (portrait, about 3:4, under 300 KB works best). Keep the same file name.

## Edit content (all in `script.js`)
- **Skills:** add names to the arrays in `SKILLS`, e.g. `"Frontend Development": ["HTML5", "CSS3"]`. Only add skills you are confident in. Empty categories show dashed "Add skill" placeholders.
- **Projects:** edit the `PROJECTS` list. Add `github` and `demo` links, set `placeholder: false`, and put thumbnails in `assets/`. Delete an object to remove a project.
- **Journey:** add entries like `{ title: "…", date: "2026", detail: "…" }` under the right category in `JOURNEY`.
- **Education details:** edit the graduation year and results in `index.html` (search for "Add graduation year").
- **Typing phrases:** `TYPED_PHRASES`.

## Contact form
There is no backend, so the form does not send messages itself. After validation it opens the visitor's email app with the message pre-filled. For real delivery, connect a service such as Formspree or EmailJS.

## Deploy
**GitHub Pages**
1. Create a repository on github.com/soykot512 and upload the contents of `portfolio/` (so `index.html` is at the root).
2. Go to `Settings → Pages`, choose `Deploy from a branch`, branch `main`, folder `/ (root)`, and save.
3. Your site appears at `https://soykot512.github.io/<repo-name>/` after a minute. Name the repo `soykot512.github.io` to get `https://soykot512.github.io/`.

**Vercel**
1. Push the folder to GitHub, then sign in at vercel.com with GitHub.
2. `Add New → Project`, import the repo, leave all settings as default (no build command), and click **Deploy**.

After deploying, update the `og:image` and add an `og:url` in `index.html` with your full site URL so link previews work.
