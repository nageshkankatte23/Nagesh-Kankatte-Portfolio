# Nagesh Kankatte — Portfolio

A responsive React portfolio for Nagesh Kankatte, an aspiring frontend developer. It includes
About Me, Projects, Skills, Resume and Contact sections. The listed skills are
HTML, CSS, JavaScript and React.

## Customize

- Set your name and email in src/data.js. Update the page title and description
  in index.html.
- Replace the sample project concepts in src/data.js with your own work and
  update the illustrations in public/.
- Edit resume-print.html and replace public/resume.pdf with your own resume.
  The current resume and email address are placeholders.
- Edit the About Me paragraph in src/main.jsx to describe yourself.

## Run locally

Use Node.js 20.19+ or 22.12+ and npm.

~~~sh
npm ci
npm run dev
~~~

Open the local address printed by Vite.

## Production build and verification

~~~sh
npm run build
npm run preview
~~~

The production files are generated in dist/. Vite minifies JavaScript and CSS.
Project images use native lazy loading and the case-study dialog is loaded with
React.lazy. The hero artwork is a small WebP image.

For automated browser checks, install the test browsers and run

~~~sh
npx playwright install chromium firefox
npm run build
npm run test:smoke
~~~

The tests cover navigation, dialogs, resume download and responsive widths in
Chromium and Firefox. Screenshots are saved in docs/screenshots/ and results in
docs/verification.txt.

## Deploy with Vercel

The temporary review deployment is https://zippy-azure-cz7e20z.tmp.now .
It expires unless claimed in a Vercel account. See
docs/deployment-verification.txt for the browser checks.

1. Create a GitHub repository and push this project to it.
2. In Vercel, choose Add New Project and import the repository.
3. Select Vite, use npm run build as the build command and dist as the output
   directory. Deploy and open the production URL.
4. If you own a domain, add it in the project's Domains settings and follow
   Vercel's instructions. Vercel manages HTTPS for connected domains.
5. Test navigation, project dialogs, the resume and contact links on the live
   site. Check both desktop and mobile layouts.

Official guides
- https://vercel.com/docs/frameworks/frontend/vite
- https://vercel.com/docs/deployments

## Design challenges and solutions

- Small screens need compact navigation. A menu replaces the desktop links,
  and the project and skill grids stack on phones.
- Large pages can load slowly. Project images and the case-study dialog load
  when needed, and the hero artwork uses WebP.
- Keyboard users need usable dialogs. The native dialog element supports
  keyboard dismissal and focus management.
- Contact works without a backend through an email link and a copy button.
  Replace the placeholder email before publishing.

## Screenshots

Desktop and mobile screenshots are in docs/screenshots/. The project stories
are illustrative examples and should be replaced with your own projects.
