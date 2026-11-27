# rushinga.github.io

Personal portfolio of **Cedrick Ashimwe Rushinga** — live at <https://rushinga.github.io>.

A single page with a tiling-window (Omarchy/Hyprland-inspired), monochrome look, in plain HTML/CSS/vanilla JS. No build step: edit a file, commit, push to `main`, and GitHub Pages republishes in a minute or two.

## How to edit content

| What | Where |
|---|---|
| Name, headline, whoami, experience, education, skills, contact | `index.html` (each section is a `<section id="...">` block) |
| Projects | `assets/main.js` → the `PROJECTS` array at the top |
| Colours, fonts, layout | `assets/style.css` (`:root` = dark monochrome theme, `[data-theme="light"]` = white theme) |
| Not-found page | `404.html` |

### Add a project
Add an object to `PROJECTS` in `assets/main.js`:

```js
{ name: "my-app", featured: false, description: "One-line summary.", stack: "React · Node", link: "https://..." }
```

### Add a job or school
Copy one `<li>…</li>` inside the `experience` or `education` list in `index.html` and change the text. Newest goes first.

### Preview locally
```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

### Animations
Linux-style touches live at the bottom of `assets/main.js` and `assets/style.css`: a short boot intro (once per browser session), section commands that type themselves, panels/log lines/chips that reveal on scroll, and `>` hover prompts on buttons. All are skipped for visitors with "reduce motion" turned on, and content stays visible if JavaScript fails.
