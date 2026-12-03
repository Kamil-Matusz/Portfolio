# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal portfolio / CV site for Kamil Matusz (backend engineer). React 19 + TypeScript + Vite 8, no UI framework, no CSS preprocessor. Interface language is Polish.

## Commands

```bash
npm run dev            # Vite dev server
npm run build          # tsc -b && vite build
npm run preview        # serve dist/ with SPA fallback (use to verify routes)
npm run lint           # oxlint
npx tsc -b             # typecheck only, faster than a full build
```

No test runner is configured. There are no tests to run after a change - verify with `npx tsc -b && npm run lint && npm run build`, and for routing or layout changes smoke-test against `npm run preview`.

## Architecture

Four modules carry the whole site. Understand how they divide responsibility before editing.

**`src/content/` - the only place content lives.**
Five files. `types.ts` is the contract: `routeIds` (plus `PageId`/`pageIds`, the same list without `home`, which drive `views` and `<Routes>`), `IconKey` and the `Content` interface that both languages must satisfy - a field missing from one translation is a `tsc -b` error, which is the whole point of having an explicit interface instead of `as const` inference. `shared.ts` holds what is language-invariant and dangerous to duplicate: `identity`, `links`, `certifications`, `stackGroups`. `pl.ts` and `en.ts` hold every translated string, including the `ui` block for chrome like "Dalej" or "Certyfikaty" - no user-visible string belongs in a component. `index.ts` is the barrel: `content`, `hrefFor`, `currentRouteId`, `LangContext`, `useLang`, `useSite`.

A work entry groups one or more `roles` under a company, so a promotion inside one company stays one entry. `icon` is a sprite key typed as `IconKey` (see below), not a free string. Arrays are `readonly`, so props that receive them must be typed `readonly string[]`. Work history, education and projects are duplicated across `pl.ts` and `en.ts` by design - nothing catches an entry added to one file and not the other, so add them in pairs. Much of it is still placeholder text pending real profile data from the user.

**`src/App.tsx` - shell only.**
`App` is just the language split: `/en/*` and `/*` both render `Site`, which provides `LangContext` and holds the chrome - `Particles` (fixed canvas background), `Nav` (glass top bar with a hamburger below 1024px), the inner `<Routes>` generated from `nav`, `Footer` and the back-to-top button. Holds four hooks: `useDocumentHead` (sets `<html lang>`, `document.title` and the `hreflang` alternates - these are injected at runtime because Vite tries to resolve a `<link href>` in `index.html` as a build asset and dies on `href="/"`), `useScroll` (rAF-throttled; returns scroll `progress` for the nav bar and `y` for the glass state and back-to-top), `useScrollReset` and `useReveal`, the last two keyed on `location.pathname` so they re-fire on navigation. `useReveal` is a single `IntersectionObserver` that queries `.reveal` from the DOM and adds `.is-in` - it is not a per-component hook, so any new element that should animate in just needs the `reveal` class.

**`src/pages.tsx` - page components.**
`Home`, `Experience`, `Education`, `Projects`, `Stack`, `Contact`, `NotFound`, plus the shared `Section`, `PageHead`, `Tags`, `Chips`, `Socials` (also used by the footer) and `Next` building blocks. Home is the hero (greeting, name, `useTypewriter` cycling through `profile.taglines`, monogram avatar) plus one scroll section (`#about`); every other page is its own route with a `PageHead` instead of the masthead. Components take no content props - they call `useSite()` for the active language and `useLang()` + `hrefFor()` for internal links. `Next` takes a `RouteId`, not a path, and is used three times, chaining home -> experience -> education -> projects.

**`src/index.css` + `src/App.css` - the design system.**
`index.css` holds every token on `:root` (palette, two font stacks, `--nav-h`, `--gutter`, `--step`, `--radius`, `--ease`). The site is dark-only by decision of the user - there is no light palette and no `prefers-color-scheme` switch, and `color-scheme: dark` is declared both on `:root` and in the `index.html` meta. Do not reintroduce a light theme. `App.css` holds layout and should reference tokens for colors and font families; the translucent emerald tints (`rgba(16, 185, 129, …)`) are the accepted exception. Class names are BEM-ish (`.nav__link`, `.entry__points`); shared building blocks are `.card` (+ `.card--hover` for the lift), `.pill`, `.btn` and `.mono`. Two responsive breakpoints, deliberately: 1024px swaps the inline nav for the hamburger menu, and 900px is the layout breakpoint that collapses the two-column grids. The first one is sized to the Polish labels, which are the long ones - measure the nav in PL after adding a seventh item and raise it if the links collide with the brand.

## Routing

`BrowserRouter` (set up in `src/main.tsx`). The language lives in the URL: Polish is the default and unprefixed (`/`, `/doswiadczenie`, `/wyksztalcenie`, `/projekty`, `/stack`, `/kontakt`), English is prefixed and has its own slugs (`/en`, `/en/experience`, `/en/education`, ...). Deliberately no localStorage and no `navigator.language` redirect - the site is shared as a link, so the link has to decide the language.

Pages are identified by `RouteId`, never by slug. Build internal links with `hrefFor(lang, id)` and read the current page with `currentRouteId(pathname, lang)`; the language switcher relies on the latter to stay on the same page when you switch. Both the rail nav and `<Routes>` are generated from `routeIds`, so they cannot drift - adding a page means adding an id in `types.ts`, an entry in `views` in `App.tsx`, and `nav` + `pages` entries in both language files, all of which `tsc -b` enforces. Nav uses `NavLink` and active state is styled via `[aria-current]` - React Router sets that attribute itself, so do not add an `.active` class selector. The switcher uses plain `Link` because its "active" means current language, not current page.

`npm run preview` is plain `vite preview`, which already serves the SPA fallback, so it is the way to check a direct hit on a deep route. Hosted on GitHub Pages under `/Portfolio/` - `base` in `vite.config.ts` and `BrowserRouter basename={import.meta.env.BASE_URL}` must stay in sync with the repo name. `.github/workflows/deploy.yml` (repo root) builds on push to `main` and copies `index.html` to `404.html` as the SPA fallback, so direct hits on `/projekty` and `/en/projects` still render. The `hreflang` alternates are built from `window.location.origin` + `BASE_URL`.

## Design direction

Dark emerald developer portfolio, modelled on github.com/dawidolko/portfolio at the user's request (it replaced an earlier Swiss / editorial look) - keep new UI consistent with it:

- Near-black green background (`--bg`), translucent glass cards (`--surface`, 14px radius, emerald hairline border, soft shadow) that lift and glow on hover, pill-shaped tags, chips and badges.
- Emerald accent family: `--accent` #10b981 for links, active nav and highlights, `--accent-light` #34d399 for the name and hover states, `--accent-dark` / `--accent-deep` for the timeline and primary buttons. Gradients are allowed for underlines, the timeline line, page titles and progress bars.
- Two type roles: `Plus Jakarta Sans` for everything, `JetBrains Mono` for the typewriter line, dates, eyebrows and footer headings.
- Motion: canvas particles, typewriter, waving hand, floating avatar, reveal fade, card lift, back-to-top. All of it must stay behind `prefers-reduced-motion` - `Particles` and `useTypewriter` check it in JS, the rest via `index.css` and the `.reveal` / `.particles` rules in `App.css`. No new runtime dependencies for effects; they are hand-written on purpose.
- The hero avatar is a monogram until the user supplies a photo.

## Icons

`index.html` carries an inline `<svg class="sprite">` of `<symbol id="i-*">` brand marks, hidden by a small `<style>` in `<head>` (width/height 0, never `display: none` - that breaks `<use>`). The single `Mark` component in `pages.tsx` renders `<use href="#i-KEY">`, and the symbols carry no `fill`, so they inherit `currentColor`. Each mark gets its brand color from a `--brand-<IconKey>` token in `index.css`, set inline on the `<svg>` as `color: var(--brand-${icon})` - one token per `IconKey`, tuned for legibility on the near-black paper rather than copied literally from the brand guide. This is asked for by the user. `Mark` takes `brand={false}` to drop that inline color and inherit the surrounding one - used for the monochrome `github` / `linkedin` / `mail` marks in `Socials`, contact cards and project cards. Adding an `IconKey` means adding its `--brand-*` token, or the icon silently falls back to the surrounding text color. Keeping it inline rather than in `public/icons.svg` costs ~23 kB gzip on the document but avoids the external-`<use>` + `currentColor` bugs in older Safari.

Two callers. `Chips` (stack page, certifications) takes `Tech` objects, so its `icon` is type-checked. `Tags` (work history, projects) takes plain strings and resolves them through `iconFor()` in `shared.ts`, which lowercases, strips a trailing version number (`.NET 9` -> `.net`) and looks the result up in `techIcons`. Nothing type-checks that a stack string has an entry - an unmapped tag just renders as text, which is the intended fallback for things with no devicon mark (`Hangfire`). A few rows are deliberate stand-ins rather than exact matches: `Cypher` borrows the Neo4j mark, `ASP.NET` and `EF Core` the .NET family. Adding a tech to `pl.ts`/`en.ts` means adding its `techIcons` row too, or it silently stays grey.

Marks come from [devicon](https://github.com/devicons/devicon) (MIT), `-plain` variant where it exists, `-original` otherwise. To add one: take its SVG, strip every `fill="..."` attribute (leave `fill-rule`), keep the `viewBox`, and paste it as a new `<symbol>`. Check the shape first - some variants (`entityframeworkcore-plain`) are a filled square with the logo knocked out, which flattens to a solid block once the fills are gone; the `-line` variant is the one that survives.

## Leftovers

`src/assets/hero.png`, `react.svg`, `vite.svg` and `public/icons.svg` are unreferenced Vite template files - only `public/favicon.svg` is actually linked from `index.html`. `README.md` is still the unmodified Vite template and does not describe this project. `AGENTS.md` is a one-line `@CLAUDE.md` include, so guidance belongs here, not there.
