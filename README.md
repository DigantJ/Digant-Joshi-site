# Digant Joshi, portfolio

Live at https://digantjoshi.in. Built with Next.js (App Router) and React. No UI libraries, no database.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # run the production build
```

Needs Node 20.9 or newer.

## Where things are

```
app/
  layout.jsx            page title, share image, fonts, SEO data
  page.jsx              the page, built from the components below
  globals.css           all styles (desktop first, phone rules near the end)
  icon.svg              browser tab icon
components/
  ParticleBackground    full-screen canvas and the "Open to work" ring
  Nav                   top bar and mobile menu
  Hero                  opening screens (portrait, orbits, sphere, India map)
  WorkRail              the "Selected work" strip
  Stats, CaseStudies, Experience, Certifications, Outro
  WorkflowDiagram       draws the n8n workflow pictures from data
  WorkflowFigure        shows a real n8n screenshot if one exists, else the drawing
data/
  site.js               ALL the text: projects, experience, certificates, contact links
  workflows.js          nodes and arrows for the workflow diagrams
lib/
  particles.js          the particle animation engine
  portraitData.js       packed points for the portrait and the map (do not edit by hand)
public/                 resume.pdf, patent-publication.pdf, og-image.png, images/
```

## Common edits

- **Change text, add a project, add a certificate:** edit `data/site.js` only.
- **Add a real n8n screenshot:** put `n8n-pharmacy.png` or `n8n-cement.png` in `public/`. It replaces the drawn diagram automatically.
- **Replace the resume:** overwrite `public/resume.pdf` with the same file name.
- **Change colours or spacing:** `app/globals.css`.
- **Add a new workflow diagram:** add an entry in `data/workflows.js`, then use its key in `data/site.js`.

## Deploying

Pushing to `main` deploys to Vercel. Work on a branch and open a pull request first: Vercel builds a preview link for every branch, so you can check changes before they go live.
