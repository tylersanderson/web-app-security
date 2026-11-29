# Web Application Security Demos

A small [Next.js](https://nextjs.org) app containing intentionally vulnerable, interactive demos of common client-side web attacks. It is meant for learning, workshops, and presentations: each attack has its own page you can open, poke at, and inspect in browser dev tools.

> **Warning:** These pages are deliberately insecure (e.g. unsanitized `dangerouslySetInnerHTML`, `rel="opener"`, embeddable pages). Do **not** deploy this to a public or production environment, and do not copy these patterns into real applications.

## Presentation

These demos accompany a Nebraska.Code talk on web application security.

- **Video:** [Watch the recording on YouTube](https://www.youtube.com/watch?v=JxgxiAD2j30)
- **Slides:** [slides/web-application-security.pdf](slides/web-application-security.pdf)

## Demos

| Route | Attack | What it shows |
| --- | --- | --- |
| `/xss` | Cross-Site Scripting (reflected) | Renders the `search` query param as raw HTML. Includes preset payloads (alert, cookie theft, redirect) and an **Encoded** toggle that renders the same input safely as text. |
| `/clickjacking` | Clickjacking | Overlays an invisible `<iframe>` of `/email?email=hacker@evil.com` over a decoy "Free Prize!" button. A slider controls the iframe opacity so you can reveal the trick. |
| `/email` | Victim page for clickjacking | A "Change Email" form pre-filled from the `email` query param. It can be framed because no `X-Frame-Options` / CSP `frame-ancestors` header is set. |
| `/tabnabbing` | Tabnabbing | Opens `/legit` in a new tab via `window.open`, then after 5 seconds navigates that tab to `/hacked` (a stand-in for a phishing page). |
| `/reverse-tabnabbing` | Reverse tabnabbing | A `target="_blank"` link with `rel="opener"` to `/hacked`, leaving `window.opener` available to the new page. |
| `/legit`, `/hacked` | Helper pages | The "trusted" and "attacker" pages used by the tabnabbing demos. |
| `/` | Home | Still the default `create-next-app` landing page (no index of demos yet). |

### Suggested walkthroughs

**XSS**
1. Open `/xss`, click **Alert Payload**, then **Submit** with **Encoded** off. The payload is injected via `dangerouslySetInnerHTML`.
2. Try **Cookie Payload** to read the `auth_token` cookie the page sets on load (it is not `HttpOnly`, so JavaScript can read it), and **Redirect Payload** to send the user to `/hacked`.
3. Turn **Encoded** on and resubmit: the input is rendered as text by React and nothing executes.
4. Because input is reflected through the URL, you can also craft links such as `/xss?search=<payload>&escaped=false`.

   Note: whether an injected `<script>` actually runs depends on how the HTML is inserted (scripts added via `innerHTML` on the client do not execute; scripts present in server-rendered HTML do). If a payload does not fire, try an event-handler payload such as `<img src=x onerror="alert(1)">`.

**Clickjacking**
1. Open `/clickjacking`. Drag the slider to increase the iframe opacity and see the real "Change Email" page sitting on top of the decoy button.
2. Clicking the decoy actually clicks the hidden form's controls.
3. Fix to try: add `X-Frame-Options: DENY` or `Content-Security-Policy: frame-ancestors 'none'` in `next.config.ts` headers and reload.

**Tabnabbing / reverse tabnabbing**
1. On `/tabnabbing`, click the link, switch back to the original tab, and watch the new tab change from `/legit` to `/hacked` after ~5 seconds.
2. On `/reverse-tabnabbing`, click the link, then in the new tab's console inspect `window.opener`. Replace `rel="opener"` with `rel="noopener noreferrer"` to see the mitigation.

## Tech stack

- [Next.js 15](https://nextjs.org/docs) (App Router, Turbopack in dev)
- [React 19](https://react.dev) and TypeScript 5
- [MUI (Material UI) 7](https://mui.com) with Emotion, wired up through `@mui/material-nextjs` (`AppRouterCacheProvider` in `src/app/layout.tsx`)
- ESLint 9 with `eslint-config-next`

## Getting started

Prerequisites: Node.js 18.18+ (20+ recommended) and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Important:** the clickjacking and reverse-tabnabbing demos hard-code `http://localhost:3000` URLs. Run the dev server on port 3000, or update those URLs if you change the port or host.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server with Turbopack |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint via `next lint` |

## Project structure

```
src/app/
├── layout.tsx              # Root layout: Geist fonts, MUI cache provider, metadata
├── page.tsx                # Home (default create-next-app template)
├── globals.css, page.module.css
├── xss/page.tsx            # Reflected XSS demo + encoded/safe toggle
├── clickjacking/page.tsx   # Invisible iframe overlay demo
├── email/page.tsx          # Frameable "Change Email" victim form
├── tabnabbing/page.tsx     # window.open + delayed location replace
├── reverse-tabnabbing/page.tsx  # target=_blank + rel=opener
├── legit/page.tsx          # "Trusted" page
└── hacked/page.tsx         # "Attacker" page
public/                     # Static assets
slides/
└── web-application-security.pdf  # Presentation slides
```

Every demo is a self-contained client component (`"use client"`) built from MUI components, so adding a new one is just a new folder with a `page.tsx`.

## Mitigations cheat sheet

| Attack | Mitigation |
| --- | --- |
| XSS | Never inject untrusted input as HTML; let React escape it, sanitize when HTML is required (e.g. DOMPurify), set a strict `Content-Security-Policy`, and mark session cookies `HttpOnly`. |
| Clickjacking | Send `X-Frame-Options: DENY` or CSP `frame-ancestors`; consider `SameSite` cookies. |
| Tabnabbing | Use `rel="noopener noreferrer"` on `target="_blank"` links; avoid `window.open` without `noopener`. |
| Reverse tabnabbing | Same as above; modern browsers imply `noopener` for `target="_blank"`, which is why the demo explicitly sets `rel="opener"`. |

## Known limitations / ideas

- Home page is still the Next.js starter; replace it with an index linking to each demo.
- `layout.tsx` metadata description is still "Generated by create next app".
- The `/xss` page sets a demo `auth_token` cookie with the `secure` flag, which browsers only honor over HTTPS or on `localhost`.
- No tests are included.
