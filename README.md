# Rupali Jat — Developer & AI Enthusiast

"Night drive through a data city" portfolio. Next.js (static export), TypeScript, Tailwind CSS,
Three.js with React Three Fiber, GSAP ScrollTrigger and Lenis.

## Run locally (Node.js 20.9 or newer)
    npm install
    npm run dev          # http://localhost:3000
    npm run typecheck
    npm run build        # static site in out/

## Deploy on Vercel (simplest)
1. Create a new GitHub repository and push this folder:

       git init && git add . && git commit -m "Portfolio"
       git branch -M main
       git remote add origin https://github.com/rupali140/<repo-name>.git
       git push -u origin main

2. On vercel.com choose Add New > Project, import the repository and click Deploy.
3. For a custom domain, set the environment variable NEXT_PUBLIC_SITE_URL to its full
   address and redeploy, so link previews point to the right place.

## Deploy on GitHub Pages instead
    NEXT_PUBLIC_BASE_PATH=/<repo-name> NEXT_PUBLIC_SITE_URL=https://rupali140.github.io npm run build
    touch out/.nojekyll
    rm -rf docs && cp -r out docs
    git add -f docs && git commit -m "Build" && git push
Then Settings > Pages > Deploy from a branch > main, /docs.
(Windows PowerShell: set $env:NEXT_PUBLIC_BASE_PATH and $env:NEXT_PUBLIC_SITE_URL first.)

## Edit content
- Text, links, projects, skills, education: `src/data/profile.ts`
- About text: `src/components/sections/About.tsx`
- Colours and fonts: `src/app/globals.css`
- Screenshots: `public/projects/` (1440 x 900 WebP)
- Resume: replace `public/Rupali_Jat_Resume.pdf`
- Link preview image: `public/og.jpg`

## Structure
    src/app          page, layout, metadata, styles, 404
    src/components   sections/, three/ (city scene), ui/, nav, cursor, preloader, scroll
    src/data         site content
    src/lib          GSAP setup and shared scroll state

## Accessibility and fallbacks
- Reduced motion: no preloader, smooth scrolling, pinning or animation; the 3D scene is still.
- No WebGL 2 or data-saver mode: a CSS skyline is shown.
- Horizontal projects only on large screens; smaller screens stack them.
