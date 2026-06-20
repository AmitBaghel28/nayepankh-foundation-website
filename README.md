# NayePankh Foundation — Website Redesign

A frontend internship assignment: a modern, responsive redesign of the NayePankh Foundation
website, built with React + Vite.

## Why a redesign, not a from-scratch generic NGO site

The current live site (nayepankh.com) is built on Hostinger's drag-and-drop website builder.
While functional, it has a few concrete UX problems this project addresses:

1. **No dedicated Volunteer page.** The "Join Us" call-to-action on the live site links to the
   Donate page, conflating volunteering with donating. This redesign gives volunteering its
   own page, with its own form.
2. **Weak navigation priorities.** The live site's top-level nav includes "Our Certificates"
   and "NewsPaper-Recognition" but no Contact link and no Programs page. This redesign moves
   Programs, Volunteer, and Contact into the primary navigation.
3. **Programs buried in text.** What the foundation actually does (education, food, clothes,
   hygiene awareness) is described in paragraph form on the About page rather than given clear
   visual treatment. This redesign gives each program its own card with specifics.
4. **Inconsistent visual hierarchy.** This redesign uses a consistent spacing scale, a single
   color system, and a defined grid rather than stacked full-width images.

## Tech Stack

- React 19 + Vite
- React Router (client-side routing)
- Plain CSS with CSS custom properties (no framework) — chosen deliberately to demonstrate
  CSS fundamentals rather than lean on a utility framework
- No backend — forms validate client-side and show a confirmation state on submit

## Pages

| Page | Purpose |
|---|---|
| Home | Overview, key stats, program previews, mission snippet, volunteer CTA |
| About | Founding story, mission & vision, student-led organization explanation |
| Programs | Detailed breakdown of all four initiatives |
| Volunteer | Why-join content + volunteer signup form |
| Contact | Contact details, social links, contact form |

## Project Structure

```
nayepankh-website/
├── index.html
├── package.json
├── vite.config.js
├── public/
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── components/
    │   ├── Navbar.jsx / Navbar.css
    │   ├── Footer.jsx / Footer.css
    │   ├── SectionHeading.jsx
    │   ├── ProgramCard.jsx / ProgramCard.css
    │   ├── VolunteerForm.jsx
    │   ├── ContactForm.jsx
    │   └── Forms.css
    ├── pages/
    │   ├── Home.jsx / Home.css
    │   ├── About.jsx / About.css
    │   ├── Programs.jsx / Programs.css
    │   ├── Volunteer.jsx / Volunteer.css
    │   ├── Contact.jsx / Contact.css
    │   └── NotFound.jsx
    └── styles/
        ├── variables.css
        └── global.css
```

## Setup Instructions

```bash
npm install
npm run dev       # development server
npm run build      # production build
npm run preview    # preview production build locally
```

## Deployment to Vercel

1. Push this project to a GitHub repository.
2. Go to vercel.com and click "New Project".
3. Import the GitHub repository.
4. Vercel auto-detects Vite — confirm these settings:
   - Framework Preset: Vite
   - Build Command: npm run build
   - Output Directory: dist
5. Click Deploy.

Alternatively, using the Vercel CLI:

```bash
npm install -g vercel
vercel
```

## Known Limitations / Future Improvements

- Forms are client-side only (no backend). A real deployment would connect the Volunteer and
  Contact forms to an API or a service like Formspree/EmailJS.
- No CMS — program and content text is hardcoded in the JSX files. A future version could pull
  this from a headless CMS so non-technical team members can update content.
- No image assets included — all visuals are CSS-based (color blocks, icons via emoji) rather
  than photography, since no licensed photos of the foundation's actual work were available
  for this assignment.
- No automated tests were added given the scope of this as a fresher assignment, but component
  structure (separate form components, reusable ProgramCard/SectionHeading) was kept testable.
