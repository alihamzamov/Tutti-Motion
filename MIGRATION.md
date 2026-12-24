# Migration record

Moving the Tutti Motion wedding films site from ChatGPT Sites
(`tutti-motion-films.evenpumpkin11.chatgpt.site`) to a standalone project for Vercel.
This is a migration, not a redesign. Checked on December 23 and 24, 2026.

## What the original is

- One page of plain HTML, one stylesheet, one script. No framework, no build step, no backend.
- The host serves the original, unminified source, so the migration works from the real code
  rather than from a visual copy.
- No source export was provided. The `Website Claude Code` folder in OneDrive is a different
  website (general videography, packages, portfolio) and was not used.

## Inventory of the original

### Sections

| Section | Anchor | Contents |
| --- | --- | --- |
| Header | `#top` | Stamp logo, name, 5 navigation links, menu button at 790px and below |
| Hero | `#film` | Headline, consultation button, Curtis & Dana featured film card |
| Film dialog | opens from the card | Title, close button, "Film playback coming soon" |
| Our approach | `#experience` | Heading, copy, quote, 3 details |
| About | `#about` | Raymond's portrait and story, Raymond You and Ali Hamza credits |
| Orchestra | inside `#about` | Performance video with poster, caption, copy |
| Process | `#process` | 3 numbered steps |
| Contact | `#contact` | Copy, email link, location, consultation form |
| Footer | none | Logo, copyright with the current year, email link |

### Media

| File | Size | Used for | In this project |
| --- | --- | --- | --- |
| `logo.png` | 512 x 512, 206 KB | Header, footer, home-screen icon | Original kept. Header and footer use a 276px copy (32 KB) |
| `favicon.png` | 64 x 64, 7 KB | Browser tab icon | Original file |
| `raymond-violin.webp` | 595 x 943, 32 KB | About portrait | Original file |
| `orchestra-poster.jpg` | 1230 x 720, 127 KB | Video poster | Original file |
| `raymond-orchestra.mp4` | 1230 x 720, 58 s, 11.3 MB | Orchestra video | Original file |
| Curtis & Dana still | 1280 x 720, 161 KB | Film card and dialog | Same file YouTube serves, now stored here as `curtis-dana.jpg` |

The photos and video are already compressed for the web. Compressing the film still again would
have saved about 14% and cost visible quality, so only the logo was resized.

### Fonts

No font files. The design uses fonts already on the visitor's device: Arial (then Helvetica) and
Georgia (then Times New Roman).

### Behaviour

- Mobile menu: opens and closes, updates its accessible label, closes when a link is chosen.
- Film dialog: opens from the card, closes with the button, Escape or a click outside, and returns
  focus to the card. It can already play a film if it is given a video file, but the original has
  none.
- Consultation form: checks the required fields, then opens the visitor's own email app with a
  message addressed to `info@tuttimotion.com`. It sends nothing itself.
- Footer year fills in from the current date.
- Smooth scrolling, a sticky header, hover and focus styles, and reduced-motion support.
- Breakpoints at 930px, 790px and 520px.

### What depended on ChatGPT Sites

| Dependency | Now |
| --- | --- |
| Hosting | Any static host. Set up for Vercel |
| Bot-check script the host injected into the page | Gone. It was not part of the site |
| Unknown addresses showed the homepage | Rebuilt in `src/pages/404.astro` |
| Film still loaded from YouTube (external, not ChatGPT) | Stored in the project |
| Backend, database, accounts | None existed |

## Checklist

"Compared" means the original's exact files and this project were run side by side and measured by
script in Chrome.

- [x] Every section, heading and paragraph matches the original text exactly, apart from the film
      (see "The film")
- [x] All media files are present and load
- [x] Layout matches: every element compared at 17 widths from 320px to 1920px, including both sides
      of each breakpoint, plus the open menu and open dialog. No element moved
- [x] Colours, type, spacing, borders and shadows match: every computed style compared. The
      stylesheet is the original, apart from the rules for the film player
- [x] Hover, focus and transition styles match
- [x] Every navigation link lands on its section, by click and by direct address
- [x] Mobile menu works
- [x] Film dialog works, including all three ways to close it, and by keyboard
- [x] The film plays in the dialog with sound, stops when the dialog closes, and fits on screens from
      320px phones to 1920px, including a phone held sideways
- [x] Orchestra video plays and seeks
- [x] Consultation form: required fields enforced, and the prepared email is identical to the
      original's, including accents, emoji and line breaks
- [x] Unknown addresses show the homepage, with a proper "not found" status
- [x] Production build succeeds from a clean install
- [x] No console errors, no broken links, no missing files
- [x] No requests to ChatGPT Sites, and none to any other outside server until a visitor opens the film
- [x] ZIP unpacks and builds on its own
- [x] First published at <https://tutti-motion-website.vercel.app> on December 23, 2026. Every file
      matched the tested build, and the layout, links, menu, film, video, form, link-preview tags and
      unknown addresses were checked again there
- [x] Published again the same day from a new Vercel project that builds from GitHub, at the same
      address. The text, media files, mobile menu, film dialog and unknown addresses were checked again
- [x] Live at <https://tuttimotion.com> since December 24, 2026. The security certificate, the forward
      from `www`, the media files, link-preview tags and unknown addresses were checked there, and the
      domain's email records are the same as before
- [x] WebKit, the engine in Safari: layout and colours match at three widths, the videos play, and the
      form prepares the same email

## Not tested

- The film playing at `tuttimotion.com`. YouTube says it will play there, but it hasn't been watched at
  that address.
- Firefox.
- Real phones and tablets. Their layouts were checked at phone and tablet screen widths on a Mac.
- Sending the message from an email app. The prepared message was checked, but not sent.

## The film

The original had no film, only a "coming soon" message. At your request on December 23, 2026, the card
now plays the copy on Raymond's YouTube channel, which is unlisted there.

- The card says "Watch the film" instead of "Playback coming soon", and its spoken label starts with
  "Watch" instead of "Preview".
- The player is YouTube's, so it has YouTube's controls and logo.
- Safari doesn't let embedded players start with sound, so visitors there press play once more.
- After a click inside the player, Escape goes to YouTube and no longer closes the dialog. The close
  button and a click outside it still do.
- On short screens the player shrinks so the whole film fits. Otherwise it has the same size and place
  as the original's.

## Other differences from the original

None of these changes how the page looks.

- The logo is delivered at a sensible size (see Media).
- The film still is stored here instead of loading from YouTube.
- Images state their dimensions, so the page no longer shifts while they load.
- Unknown addresses return "not found" to search engines. The original reported success for every
  address, including ones that never existed.
- The page has a canonical link and link-preview tags, so shared links show the title and the film
  still.

## Missing originals

- **The Curtis & Dana film file.** It was never on the original site. It is only needed if you want to
  show the film without YouTube.
- **Larger masters** of the portrait (595 x 943), the film still (1280 x 720) and the orchestra clip
  (1230 x 720). These are the versions the original site used, and they are only needed if you want
  them sharper or bigger.

## Services and credentials

- A Vercel account on the Pro plan. Vercel's terms limit the free plan to non-commercial use.
- A GitHub account, `alihamzamov`, which holds the code. Vercel publishes from it.
- Access to the DNS settings for `tuttimotion.com`, if they ever need changing. They are at Squarespace,
  in the account that was made when the domain was bought through Google Workspace.
- YouTube hosts the film. The site needs no account or key for it.
- The site itself needs no API keys, passwords or environment variables.

## Carried over unchanged

An automated accessibility check (axe) gives the same result on both sites. It finds one issue, in
three places: the spoken labels on the two logo links and the film card don't contain the words
shown on screen, which can confuse voice control.
