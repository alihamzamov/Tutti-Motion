# Tutti Motion website

The Tutti Motion wedding films site: one page, built with [Astro](https://astro.build) into plain
HTML, CSS and a little JavaScript. One small function sends the consultation form. There is no database
or sign-in, and it uses nothing from ChatGPT Sites.

[MIGRATION.md](MIGRATION.md) records what was moved, what was checked, and what is still missing.

## Run it on your computer

1. Install Node.js 26 (the LTS version) from [nodejs.org](https://nodejs.org).
2. Open a terminal in this folder and run:

```bash
npm install
```

```bash
npm run dev
```

3. Open <http://localhost:4321>. The page updates as you save changes.

To check the finished version instead, run `npm run build` and then `npm run preview`. The build goes
into `dist/`.

The consultation form can't send from your computer, because its function only runs on Vercel, so it
shows its error message there. Try the form on a branch preview instead (see below).

`npm install` may report vulnerabilities in `svgo`. That is a tool inside Astro that works on SVG files
while the site is being built, and this site has none. Don't run `npm audit fix --force`: it would
replace Astro with a version two major releases older.

## Put it on Vercel

### Update tuttimotion.com

tuttimotion.com is built from the GitHub repository
[alihamzamov/Tutti-Motion](https://github.com/alihamzamov/Tutti-Motion), which is connected to the
Vercel project `tutti-motion-website`. This folder is a copy of that repository. **Anything pushed to
the `main` branch goes live by itself**, usually within a minute, so use another branch first:

1. In this folder, start a branch with any short name you like:

```bash
git switch -c my-change
```

2. Make your changes, then save and push them:

```bash
git add -A && git commit -m "Describe the change"
```

```bash
git push -u origin my-change
```

3. In Vercel, open the project's **Deployments** and visit the preview of that branch. It asks you to
   sign in to Vercel. tuttimotion.com has not changed yet.
4. When you are happy with it, merge the branch into `main` on GitHub. That publishes it.
5. Bring this folder up to date before the next change:

```bash
git switch main && git pull
```

### Or start a new Vercel project

1. Push this folder to a new GitHub repository.
2. Import that repository at [vercel.com/new](https://vercel.com/new). Vercel recognises Astro by
   itself, so leave every setting as it is and select **Deploy**.

### Plan and limits

- **The site needs Vercel's Pro plan** ($20 a month in December 2026). The free Hobby plan is only for
  "personal or non-commercial use" ([terms](https://vercel.com/legal/terms)).
- **Publish through GitHub rather than the `vercel` command.** This project is about 101 MB, nearly all
  of it video, and [command-line uploads](https://vercel.com/docs/limits#static-file-uploads) are
  limited to 100 MB on Hobby (1 GB on Pro).
- There is no `vercel.json` because the site doesn't need one.

### The domain

`tuttimotion.com` points to Vercel, and `www.tuttimotion.com` forwards to it. The domain was bought
through Google Workspace, and its settings are at Squarespace: go to `squarespace.com/login`, choose
**Continue with Google**, and use the Google Workspace account it was bought with. Then open
**Domains > tuttimotion.com > DNS**. These two records connect the site:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | `216.150.1.1` |
| CNAME | www | `b4cdbacf8271f6ed.vercel-dns-016.com` |

These three let [Resend](https://resend.com) send the form's emails from `forms.tuttimotion.com`. Resend
lists their full values under **Domains**:

| Type | Name | Value |
| --- | --- | --- |
| TXT | resend._domainkey.forms | Starts with `p=MIGfMA0G` |
| CNAME | send.forms | `send.forge.rmta.net` |
| CNAME | rsend.forms | `rsend.forge.rmta.net` |

**Leave the MX and TXT records and the nameservers alone.** They carry the email. Without them
`info@tuttimotion.com` stops receiving mail, and that is the address the consultation form uses.

If you ever make a new Vercel project for this domain, add both addresses under its **Domains** and use
the records Vercel shows you, because the `www` value can be different.

To go back to the old Squarespace page, replace the two records with A records for `@` with
`198.185.159.144`, `198.185.159.145`, `198.49.23.144` and `198.49.23.145`, and a CNAME for `www` with
`ext-sq.squarespace.com`.

### Environment variables

The consultation form needs one secret key. Everything else is optional.

| Name | Needed? | What it does |
| --- | --- | --- |
| `RESEND_API_KEY` | For the form | Lets the site send email through Resend. It is set in Vercel for Production and Preview. To replace it, make a new key with **Sending access** at Resend, save it in Vercel, and redeploy. Never put it in this repository, which is public. |
| `SITE_URL` | Optional | The site's public address, such as `https://tuttimotion.com`. Used for the canonical link and for the picture and title shown when someone shares the site. |
| `VERCEL_PROJECT_PRODUCTION_URL` | Set by Vercel | Used when `SITE_URL` is empty. Needs **Enable access to System Environment Variables** to be on, under **Settings > Environment Variables**. |

Without either of the last two, the site works the same, but shared links have no preview picture. To
try `SITE_URL` on your own computer, put it in front of the command:
`SITE_URL=https://tuttimotion.com npm run build`. A `.env` file has no effect.

## Change the site

| To change | Edit |
| --- | --- |
| Text | The matching file in `src/components/` |
| Colours, fonts, spacing | `src/styles/global.css` |
| Photos and the orchestra video | Replace the file in `src/assets/`, keeping its name |
| Browser tab title and search description | `src/layouts/Layout.astro` |
| Contact email address | `Contact.astro`, `ConsultationForm.astro` and `Footer.astro`, and `TO` in `api/consultation.js` |

### The Curtis & Dana film

The film plays from the site itself, not from YouTube. Its files are in `public/assets/`:

| File | What it is |
| --- | --- |
| `wedding-stream/` | The film, cut into 47 ten-second pieces with a playlist (`film.m3u8`). This is what visitors watch |
| `curtis-dana.mp4` | A smaller, lower-quality copy, played only if the stream fails |

Keep the names inside `wedding-stream/`, because the playlist refers to them. The player is
`src/scripts/film-player.ts`.

Both copies are 910 x 512, the only size the original site had. To replace the film, make a new set of
pieces, playlist and smaller copy from the full-size file. If the new film is encoded differently, such
as in 1080p, `PIECE_TYPE` at the top of the player has to match it. The names and date are in
`Hero.astro` and `FilmDialog.astro`, and the picture is `src/assets/curtis-dana.jpg`.

## The consultation form

When a visitor presses **Request a consultation**, the page sends what they typed to
`api/consultation.js`, a small function that Vercel runs. It emails the request to
`info@tuttimotion.com` through [Resend](https://resend.com), and the page shows a thank-you pop-up.
Pressing Reply on that email writes back to the visitor.

If sending fails, the page says so, keeps what the visitor typed, and asks them to try again or write to
the address directly.

| To find or change | Look in |
| --- | --- |
| The fields, the pop-up and the messages on the page | `src/components/ConsultationForm.astro` |
| The email's wording, sender and recipient | `api/consultation.js` |
| Emails that were sent, and why one failed | [Resend](https://resend.com/emails), which keeps them for 30 days |
| Errors from the function | The project's **Logs** in Vercel |

Resend's free plan sends up to 100 emails a day and 3,000 a month. To keep out automated spam, the form
has a hidden field that visitors never see, and the function refuses any request that fills it in.
