# Ali Programmers — website

Next.js (App Router, TypeScript) site for Ali Programmers.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000. Production build: `npm run build` then `npm start`.

## Where things are

- `src/content/site.ts` — all text: services, projects, process, contact details. Edit here.
- `src/app/` — pages: home, `/services`, `/work`, `/about`, `/contact`.
- `src/components/` — header, footer, service rows, work list, hero animation, contact form.
- `src/app/globals.css` — the design system (colours, type, layout).

## Before launch

- Replace the placeholder copy and the four sample projects in `src/content/site.ts`.
- Confirm the email address and add real social links.
- The contact form opens the visitor's email app. Connect it to a form service or
  server action if messages should be sent from the site itself.
