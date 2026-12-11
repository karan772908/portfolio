# Karan Kumar — Portfolio

A React + Vite portfolio site with an animated particle network background, an interactive terminal, a typewriter hero, a dark/light theme, animated stat counters, a filterable project grid with detail popups, an experience timeline and a contact form.

---

## How to run it on your PC

### 1. Install Node.js (one time only)
Download the **LTS** version from https://nodejs.org and install it.
Check it worked by opening a terminal (Command Prompt / PowerShell on Windows, Terminal on Mac) and typing:

```bash
node -v
npm -v
```
Both should print a version number (Node 18 or newer).

### 2. Unzip the project
Unzip `karan-portfolio.zip` anywhere, for example your Desktop.

### 3. Start it

**Easiest way:**
- **Windows:** double-click `start-windows.bat`
- **Mac / Linux:** open a terminal in the folder and run `sh start-mac-linux.sh`

**Or do it manually:**
```bash
cd karan-portfolio
npm install      # first time only — downloads React & Vite
npm run dev      # starts the site
```

Your browser opens **http://localhost:5173** automatically. If it doesn't, open that link yourself.
Press `Ctrl + C` in the terminal to stop the server.

---

## How to edit your content

Almost everything lives in **`src/data.js`**: your name, roles, stats, experience, projects, skills and links.
Save the file and the browser updates instantly.

**Things to fill in:**
- `socials.github` and `socials.leetcode`: your real profile URLs
- `demo` and `code` on each project: live demo and GitHub repo links (the buttons appear once filled)
- Replace `public/Karan_Kumar_Resume.pdf` with your latest resume (keep the same file name)

Colours are at the top of `src/styles.css` (`--accent`, `--accent2`).

---

## Put it online (free)

```bash
npm run build    # creates an optimised "dist" folder
```

- **Vercel:** push the project to GitHub, then import it at https://vercel.com. It detects Vite automatically.
- **Netlify:** drag and drop the `dist` folder onto https://app.netlify.com/drop.
- **GitHub Pages:** add `base: '/<repo-name>/'` in `vite.config.js`, build, then publish `dist`.

---

## Project structure

```
karan-portfolio/
├── index.html
├── package.json
├── vite.config.js
├── start-windows.bat        # double-click to run (Windows)
├── start-mac-linux.sh       # run with: sh start-mac-linux.sh
├── public/
│   └── Karan_Kumar_Resume.pdf
└── src/
    ├── data.js              # ← EDIT YOUR CONTENT HERE
    ├── App.jsx              # page layout & sections
    ├── hooks.js             # scroll reveal, typewriter, counters
    ├── styles.css           # all styling + themes
    ├── main.jsx
    └── components/
        ├── ParticleField.jsx  # animated background
        └── Terminal.jsx       # interactive terminal
```

## Troubleshooting
- **`npm` is not recognized:** Node.js isn't installed, or you need to restart the terminal after installing it.
- **Port 5173 already in use:** Vite picks the next free port; use the URL it prints.
- **Blank page:** check the terminal for errors, and run `npm install` again.

## Terminal easter egg
Type `help` in the hero terminal, or try `sudo hire karan` 😉
