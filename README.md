# Isaac Oyedele — Portfolio

Single-page portfolio for Isaac Oyedele, frontend engineer. Built with React 19, TypeScript (strict), Tailwind CSS v4 and Vite. No animation or icon libraries are used.

```bash
npm install
npm run dev       # local dev server
npm run build     # typecheck + production build → dist/
npm run preview   # serve the production build
npm run lint
```

## Visual identity

| Token | Value | Use |
| --- | --- | --- |
| Pine (primary) | `#163A31` | Identity, structure, dark surfaces |
| Signal (accent) | `#FF5B1F` | Highlights, interaction, the lanyard |
| Bone / Ink | `#F4F0E8` / `#0C1311` | Paper and type |
| Display font | Fraunces | Headings and statements |
| Body font | Geist + Geist Mono | Copy, UI and technical annotations |

All tokens live in one `@theme` block in `src/styles/index.css`.

The **I/O mark** (`src/components/brand/Logo.tsx`, `public/favicon.svg`) is built from the initials. The bar is the "I", the broken ring is the "O", and a signal block bridges the gap: input flows into output.

## Structure

```text
src/
├── assets/            optimised WebP images, logo SVG
├── components/
│   ├── brand/         Logo + LogoMark
│   ├── icons/         custom SVG icon system (Icon base + named icons)
│   ├── layout/        Footer, SkipLink
│   ├── navigation/    Navbar, MobileMenu, MenuToggle
│   ├── sections/      Hero (+ Lanyard), About, Experience, Projects, Skills, Contact
│   └── ui/            Reveal, SplitText, ButtonLink, Tabs, Tag, Marquee, CopyButton…
├── data/              all content: profile, experience, projects, skills, social links
├── hooks/             useInView, useActiveSection, usePointerTilt, useFocusTrap…
├── lib/               small pure helpers
├── styles/            design tokens + global styles
└── types/             content interfaces
```

To change any copy, edit `src/data/*`. Components contain no content.

## Assets

- **CV:** `public/cv/Isaac-Oyedele-CV.pdf`. Replace this file to update the download.
- **Screenshots:** the originals are in `assets-src/` (not shipped). The site uses the WebP versions in `src/assets/images/projects/` at 1440px, with a 760px variant. To regenerate one:
  `ffmpeg -i in.png -vf scale=1440:-2 -c:v libwebp -quality 78 out.webp`
- **Social:** `public/og-image.png` (1200×630) and `public/apple-touch-icon.png`.

## Notes

- The canonical URL, Open Graph URLs and sitemap point to `https://isaacoyedele.pages.dev`.
- The project repositories are private, so projects link only to their live sites.
- Motion uses CSS transitions, Intersection Observer and a CSS scroll-driven progress bar. All of it is disabled under `prefers-reduced-motion`.
