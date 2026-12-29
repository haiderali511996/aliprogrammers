# Ali Programmers — website

Next.js (App Router, TypeScript) site for Ali Programmers, with a built-in admin panel
for editing every page and writing blog posts.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000. Production: `npm run build` then `npm start`.

On cPanel ("Setup Node.js App"), use `server.js` as the application startup file.

## Admin panel

Open `/admin`. It is switched off until a password is set:

| Variable | Purpose |
| --- | --- |
| `ADMIN_PASSWORD` | Required, at least 8 characters. The admin login password. |
| `ADMIN_SECRET` | Optional. Signs the login cookie; set a long random value in production. |
| `CONTENT_DIR` | Optional. Folder that holds the editable content. Defaults to `./content`. |
| `ADMIN_INSECURE_COOKIE` | Set to `1` only for local testing over plain http. |

Put them in `.env.local` (never commit it) or in your host's environment settings.

What you can edit:

- **Every section** — site settings (email, phones, addresses, social links), home, services,
  expertise, about, team, customer reviews, portfolio, contact. Lists can be added to,
  removed from and reordered; images can be uploaded.
- **SEO** — the title and description of each page.
- **Blog** — write, edit, unpublish and delete posts. Each post has its own web address,
  summary, cover image, SEO title and SEO description. Posts are added to `sitemap.xml`
  automatically and carry article structured data.

Changes appear on the website as soon as you save.

### Hosting requirement

The admin saves to files (`content/site.json`, `content/posts.json`, `content/uploads/`),
so the site must run as a Node server (`npm start`) on a host with a **writable, persistent
disk** — a VPS or a cPanel/Plesk Node.js app. It does not work as a static upload or on
read-only hosts such as Vercel.

On the server, point `CONTENT_DIR` at a folder outside the code (copy `content/` there once)
so that deploying new code never overwrites what was edited in the admin. Back that folder up.

## Where things are

- `content/` — the starting content, taken from the old aliprogrammers.com.
- `src/app/(site)/` — public pages: home, about, team, expertise, services, portfolio, blog, contact.
- `src/app/admin/` — the admin panel.
- `src/lib/` — content store, login, text helpers.
- `src/app/globals.css` — the design system (colours, type, layout).
- `public/brand/` — the logo kit.

## Notes

- The contact form opens the visitor's email app, addressed to the email in Site settings.
