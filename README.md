# Tutti Motion website

The Tutti Motion wedding films site: one page, built with [Astro](https://astro.build) into plain
HTML, CSS and a little JavaScript. There is no server, database or account system behind it.

`MIGRATION.md` records how it was moved from ChatGPT Sites and what was checked.

## Run it on your computer

1. Install Node.js 26 (the LTS version) from [nodejs.org](https://nodejs.org).
2. In this folder, run:

```bash
npm install
```

```bash
npm run dev
```

3. Open <http://localhost:4321>. The page updates as you save changes.

To check the finished version instead, run `npm run build` and then `npm run preview`. The build
goes into `dist/`.

`npm install` may report vulnerabilities in `svgo`, a tool inside Astro that only runs while
building and that this site doesn't use. Don't run `npm audit fix --force`: it would replace Astro
with a version two major releases older.

## Publish changes

The site is live at <https://tuttimotion.com>. Its code is in the GitHub repository
[alihamzamov/Tutti-Motion](https://github.com/alihamzamov/Tutti-Motion), which is connected to the
Vercel project `tutti-motion-website`. Every change pushed to the `main` branch goes live by itself,
usually within a minute.

To publish from this folder, save your changes as a commit, with your own short description:

```bash
git add -A && git commit -m "Describe the change"
```

Then push it:

```bash
git push
```

To try a change without touching the live site, push it to another branch instead. Vercel gives that
branch its own preview address.

Publish only through GitHub. Anything put live another way, such as by dragging a folder onto the
Vercel project, is replaced by the next push.

The site needs Vercel's Pro plan ($20 a month in December 2026), because the free Hobby plan is
limited to "personal or non-commercial use" ([terms, section 4](https://vercel.com/legal/terms)).
There is no `vercel.json` because none is needed. Vercel recognises Astro by itself, so leave every
setting as it is.

### The domain

`tuttimotion.com` has pointed to Vercel since December 24, 2026, and `www.tuttimotion.com` forwards to
it. The domain was bought through Google Workspace, which bills it. Its settings are at Squarespace:

1. Go to `squarespace.com/login`, click **Continue with Google**, and choose the Google Workspace
   account the domain was bought with. The domain doesn't show up under other logins.
2. Open **Domains > tuttimotion.com > DNS**. Squarespace asks you to confirm with Google before you
   can change anything.

These two records, under **Custom records**, connect the site:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | `216.150.1.1` |
| CNAME | www | `b4cdbacf8271f6ed.vercel-dns-016.com` |

**Leave the MX and TXT records and the nameservers alone.** They carry the email. If they go,
`info@tuttimotion.com` stops receiving mail, and that is the address the consultation form uses.

Deleting the Vercel project takes the site offline. If you ever make a new one, add both addresses
under **Domains** there and use the records Vercel shows you, because the `www` value can be different.

To go back to the old Squarespace page, replace the two records above with the old ones: A records for
`@` with `198.185.159.144`, `198.185.159.145`, `198.49.23.144` and `198.49.23.145`, and a CNAME for
`www` with `ext-sq.squarespace.com`.

### Environment variables

None are required.

| Name | Needed? | What it does |
| --- | --- | --- |
| `SITE_URL` | Optional | The site's public address, such as `https://tuttimotion.com`. Used for the canonical link and for the picture and title shown when someone shares the site. |
| `VERCEL_PROJECT_PRODUCTION_URL` | Set by Vercel | Used when `SITE_URL` is empty. Needs **Enable access to System Environment Variables** to be on, under **Settings > Environment Variables**. |

If neither is available the site works the same, but shared links have no preview picture.

## Change the site

| To change | Edit |
| --- | --- |
| Text | The matching file in `src/components/` |
| Colours, fonts, spacing | `src/styles/global.css` |
| Photos and the orchestra video | Replace the file in `src/assets/`, keeping its name |
| Browser tab title and search description | `src/layouts/Layout.astro` |
| Contact email address | `Contact.astro`, `ConsultationForm.astro` and `Footer.astro` |

### The Curtis & Dana film

The card plays the film from
[Raymond's YouTube channel](https://www.youtube.com/watch?v=my29klfKBq8), inside the page. YouTube
is only contacted when a visitor opens it.

- **It is unlisted on YouTube.** Every visitor to this site can still watch it. It stops playing
  here if it is made private, deleted, or has embedding turned off.
- **To show a different film,** change `youtubeId` in `src/components/FilmDialog.astro`. The names
  and date are in that file and in `Hero.astro`, and the picture is `src/assets/curtis-dana.jpg`.
- **When testing, open the site at `localhost`.** YouTube refuses to play this film on a numeric
  address such as `127.0.0.1`.
- **In Safari, visitors press play once more** inside the player, because Safari doesn't let
  embedded players start with sound.

## The consultation form

The form sends nothing by itself. It opens the visitor's own email app with a message to
`info@tuttimotion.com` filled in, and the visitor presses send. If they have no email app set up,
nothing opens, and the page tells them to write to the address directly.

To have requests arrive without the visitor's email app, use one of these:

- **[Formspree](https://formspree.io) (recommended).** It forwards each request to your inbox and
  needs no server code. You need an account and the form ID it gives you. The free plan covers 50
  requests a month.
- **[Resend](https://resend.com).** It sends from your own domain. You need an account, a secret API
  key stored in Vercel, extra DNS records on `tuttimotion.com`, and a small server function added to
  this project.

Either one means changing the script in `src/components/ConsultationForm.astro`, and the note under
the button that says nothing is sent automatically.
