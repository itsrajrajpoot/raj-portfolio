# Raj Singh — Portfolio

A single-page personal portfolio built with plain **HTML, CSS and JavaScript** — no frameworks, no build step. Open `index.html` in a browser and it runs.

```
raj-portfolio/
├── index.html                    # all markup, semantic sections
├── css/styles.css                # design tokens + components + responsive
├── js/main.js                    # theme, nav, scrollspy, reveal, typing, clipboard
├── assets/
│   ├── profile.jpeg              # hero photo
│   └── Raj_Singh_Resume.pdf      # served by the Resume / Download buttons
└── README.md
```

## What's in it

- Sticky blurred header with scroll-spy nav highlighting and a scroll-progress bar
- Dark/light theme toggle, persisted in `localStorage`, defaults to your OS preference
- Hero with profile photo, animated role typewriter, and inline contact info
- About + Education + Certifications, Experience timeline, Skills grid, Key strengths, Projects, Contact
- Social links: LinkedIn, GitHub, WhatsApp, X (Twitter), Instagram, Email
- Copy-to-clipboard buttons on email and phone (with a `file://` fallback)
- Fully responsive down to ~320px; accessible (skip link, focus rings, ARIA on the menu)
- Respects `prefers-reduced-motion`, and has a clean print stylesheet

## Links

| Where | URL |
|---|---|
| LinkedIn | `https://www.linkedin.com/in/raj-rajpoot` |
| GitHub | `https://github.com/itsrajrajpoot` |
| X (Twitter) | `https://x.com/itsrajrajpoot` |
| Instagram | `https://instagram.com/its_raj_rajpoot` |
| WhatsApp | `https://wa.me/918808085313` (pre-filled message) |
| Email | `singhraj988988@gmail.com` |

The name, summary, experience bullets, education, skills, certifications, email, phone and location all come straight from your resume.

## ⚠️ Still worth a look

Each of the 4 project cards links to your **GitHub profile**, not to the individual repo. Once a project has its own repo, point that card's `<a href>` at the repo URL instead.

**Project descriptions** in the Projects section were written from the project names on your machine (Online Voting System, Student Registration System, AI Chat Bot, Task Management System). Skim them and correct anything that doesn't match what you actually built.

### Photo tip

`assets/profile.jpeg` is a 16:9 photo shown in a square frame, so CSS crops it. The crop is tuned to keep your face centred:

```css
.avatar { object-position: 85% 50%; }   /* 85% = pan right; use 50% 50% for a centred headshot */
```

If you ever swap the photo, adjust that one value (and the filename in `index.html` + the `og:image` meta tag).

## Customising

All colour, spacing and type values are CSS custom properties at the top of `css/styles.css`:

```css
[data-theme='dark'] {
  --accent:   #38bdf8;   /* primary accent  */
  --accent-2: #818cf8;   /* gradient partner */
  --bg:       #0b0f14;
}
```

Change `--accent` / `--accent-2` and the whole site re-themes — buttons, links, timeline, glows and all.

To add a project, copy any `<article class="card project">` block in the Projects section and edit the title, description and chips.

## Deploying (free)

**GitHub Pages** — fastest option:

```bash
git init
git add .
git commit -m "Add portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
git push -u origin main
```

Live at `https://<your-username>.github.io` in a minute or two.

**Netlify / Vercel** — drag the whole `raj-portfolio` folder onto their dashboard. No build command, publish directory is the folder root.

Add a `CNAME` file containing your domain if you later buy one.
