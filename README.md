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

## Publish changes to Vercel

The site is live at <https://tutti-motion-website.vercel.app>, from the Vercel project
`tutti-motion-website`. It needs Vercel's Pro plan ($20 a month in December 2026), because the free
Hobby plan is limited to "personal or non-commercial use"
([terms, section 4](https://vercel.com/legal/terms)).

There is no `vercel.json` because none is needed. Vercel recognises Astro by itself, so leave every
setting as it is.

**By dragging the folder.** There is nothing to install. These steps come from
[Vercel's guide](https://vercel.com/docs/drop) and haven't been tried with this site yet.

1. If you have the ZIP, double-click it to unpack it.
2. Sign in to Vercel and open the project `tutti-motion-website`.
3. Drag the unpacked `tutti-motion-website` folder onto the project. Vercel builds it and puts it
   live.

Don't use `vercel.com/drop` or `vercel.com/new` for this. They make a second project with its own
address, and `tuttimotion.com` would stay with the existing one.

**From the command line.** Install Vercel's tool once, then sign in when it asks:

```bash
npm install -g vercel
```

This makes a private preview of your changes:

```bash
vercel
```

This publishes them:

```bash
vercel --prod
```

This folder is already linked to the live project. A copy of it, such as the ZIP, is not: if Vercel
asks, link it to the existing project `tutti-motion-website`.

**With GitHub.** Every change you push goes live by itself.

1. Put this folder in a GitHub repository.
2. In the Vercel project, open **Settings > Git** and connect that repository.

### Moving tuttimotion.com

As of December 23, 2026, `tuttimotion.com` still shows a Squarespace "Coming Soon" page, and
`info@tuttimotion.com` runs on Google. Vercel is ready: the domain is on the project, and
`www.tuttimotion.com` forwards to it. The rest happens at Squarespace, which manages the domain.

1. Go to `squarespace.com/login`, click **Continue with Google**, and choose the Google Workspace
   account the domain was bought with. The domain doesn't show up under other logins.
2. Open **Domains > tuttimotion.com > DNS**.
3. Delete **Squarespace Defaults**. It should only list A, HTTPS and `www` records. If it also lists
   an MX record or anything from Google, stop and ask Squarespace's support first.
4. Under **Custom Records**, add these three:

   | Type | Name | Value |
   | --- | --- | --- |
   | A | @ | `216.150.1.1` |
   | A | @ | `216.150.16.1` |
   | CNAME | www | `64edbe046277d0e5.vercel-dns-016.com` |

5. **Leave the MX and TXT records and the nameservers alone.** They carry the email. If they go,
   `info@tuttimotion.com` stops receiving mail, and that is the address the consultation form uses.
6. Give it a few hours. There may be a short security warning while Vercel sets up the certificate.
7. Publish once more, so link previews use the new address. If you publish before the domain works,
   shared links can lose their preview picture until it does.

To undo it, replace those three records with the old ones: A records for `@` with `198.185.159.144`,
`198.185.159.145`, `198.49.23.144` and `198.49.23.145`, and a CNAME for `www` with
`ext-sq.squarespace.com`.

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
