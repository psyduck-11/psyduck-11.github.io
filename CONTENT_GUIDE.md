# Portfolio Content & Growth Guide

This portfolio is designed to look sharp **today** as a Robotics Engineering sophomore (even when you mostly have GitHub links and active builds) and grow effortlessly through junior year, internships, research labs, and your senior capstone.

---

## 1. Personalize Your Profile (Start Here!)

Open **`src/data/profile.ts`** and search for `EDIT HERE`:

- **Identity:** Replace `Nguyen Anh Duc`, `[Your University]`, and `[City, Country]`.
- **Links:** Set your real `github`, `linkedin`, and `email`.
- **CAD Software:** In `skillGroups`, keep the CAD tool(s) you actually use (e.g. SolidWorks, Fusion 360, Onshape).
- **Certifications:** Paste your Coursera / Python Institute verification URLs into `verifyUrl` for **PCAP** and **PCEP**.
- **Resume PDF:** Drop your resume at `public/resume.pdf`, then set `resumeUrl: '/resume.pdf'` in `src/data/profile.ts`. The Resume button will automatically appear in the header and hero!

---

## 2. Edit Your Starter Projects

Your projects live as simple Markdown files in **`src/content/projects/`**:

- `soft-robotic-hand.md` — Your current Soft Robotics / Robotic Hand focus (includes the interactive 3D `.stl` viewer).
- `robotic-hand-v1.md` — Your previous Robotic Hand project (structured as a clean GitHub-link-only spec sheet — swap in your real `repoUrl`).
- `microduck.md` — Your Microduck side project.

Every project page automatically builds a spec sheet from the `specs:` list at the top of the Markdown file, and renders everything below `---` as clean engineering documentation.

---

## 3. Add a New Project Later (Takes 2 Minutes)

Whenever you finish a class build, join a research lab, complete an internship project, or start your senior capstone:

1. Duplicate any file in `src/content/projects/` (for example, copy `microduck.md` to `ros2-mobile-base.md`).
2. Update the frontmatter fields (`idCode`, `title`, `subtitle`, `status`, `order`, `timeframe`, `categories`, `summary`, `specs`).
3. Write your engineering overview and notes below the second `---`.

Astro automatically creates `/projects/ros2-mobile-base` and adds it to your Home and Projects pages!

---

## 4. Drop In Photos, Videos, or 3D CAD (`.stl`) Files

All media fields are **optional** — if you leave them out, the site renders a clean engineering spec-sheet card instead. Whenever you are ready to add visuals:

### Cover Image
1. Save your image to `public/images/my-project.jpg`.
2. Add `coverImage: "/images/my-project.jpg"` to the project's frontmatter.

### Photo & Video Gallery
Add a `gallery:` list to any project's frontmatter:
```yaml
gallery:
  - src: "/images/hand-bench-test.jpg"
    caption: "Bench test of soft finger flexion at 25 kPa"
    type: "image"
  - src: "/videos/microduck-walk.mp4"
    caption: "First Microduck gait calibration test"
    type: "video"
```

### Interactive 3D CAD Viewer (`.stl`)
1. Export your part or assembly as a binary `.stl` from SolidWorks, Fusion 360, or Onshape.
2. Place it in `public/models/my-part.stl`.
3. Add `cadModel:` to the project's frontmatter:
```yaml
cadModel:
  src: "/models/my-part.stl"
  caption: "Parametric CAD export of soft finger mold (v0.3)"
  color: "#0f52ba"
```
The interactive Three.js viewer (orbit, zoom, wireframe, auto-rotate) activates automatically on that project page!

---

## 5. Updating & Rebuilding Your Resume

Your 1-page ATS-friendly resume is stored in two synchronized formats inside `resume/`:

- **`resume/resume.html`** — Print-ready HTML/CSS source (compiled directly into `public/resume.pdf`).
- **`resume/resume.tex`** — Overleaf-ready LaTeX source (Jake's Resume style) if you prefer compiling on Overleaf.

**Quick edits to make first:** search for `EDIT HERE` in `resume/resume.html` (and `resume/resume.tex`) to fill in your exact **GPA**, your **Advisor's name / faculty profile URL**, and your exact **Robotic Hand v1** GitHub repo link.

Whenever you edit `resume/resume.html`, regenerate `public/resume.pdf` with one command:
```bash
npm run resume:pdf
```
*(On Windows PowerShell if `npm.ps1` is blocked, run `npm.cmd run resume:pdf`.)*

---

## 6. Deploy Free to GitHub Pages

1. Create a public GitHub repository named **`<your-github-username>.github.io`**.
2. Open **`astro.config.mjs`** and update `site` to `'https://<your-github-username>.github.io'`.
3. Initialize git and push this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial robotics portfolio"
   git branch -M main
   git remote add origin https://github.com/psyduck-11/psyduck-11.github.io
   git push -u origin main
   ```
4. On GitHub, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
5. The included `.github/workflows/deploy.yml` will automatically build and publish your portfolio on every push to `main`.
