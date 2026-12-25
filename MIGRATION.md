# Migration record

Moving the Tutti Motion wedding films site from ChatGPT Sites
(`tutti-motion-films.evenpumpkin11.chatgpt.site`) to a standalone project for Vercel.
This is a migration, not a redesign. Checked on December 24, 2026, and live at
<https://tuttimotion.com> since the same day.

## What the original is

- One page of plain HTML, one stylesheet, one script. No framework, no build step, no backend.
- The host serves the original, unminified source, so the migration works from the real code rather
  than from a visual copy.
- No source export was provided. The project already on the Desktop is an earlier migration, not an
  export. It was read for reference and not changed.

## What changed since the earlier migration

The earlier migration was on tuttimotion.com until this project replaced it on December 24, 2026. The
original had been updated in between:

| Part | In the earlier migration | In the original, and in this project |
| --- | --- | --- |
| Curtis & Dana film | YouTube player | Plays from the site itself |
| Film card | "Watch the film" | "Watch the film · 7:50" |
| About photo | Raymond with his violin | Raymond traveling, shown larger |
| About text | Earlier version | Rewritten |
| Contact text | Earlier version | Rewritten |

## Inventory of the original

### Sections

| Section | Anchor | Contents |
| --- | --- | --- |
| Header | `#top` | Stamp logo, name, 5 navigation links, menu button at 790px and below |
| Hero | `#film` | Headline, consultation button, Curtis & Dana featured film card |
| Film dialog | opens from the card | Title, close button, film player, "Unable to load the film" message |
| Our approach | `#experience` | Heading, copy, quote, 3 details |
| About | `#about` | Raymond's photo and story, Raymond You and Ali Hamza credits |
| Orchestra | inside `#about` | Performance video with poster, caption, copy |
| Process | `#process` | 3 numbered steps |
| Contact | `#contact` | Copy, email link, location, consultation form with 6 fields |
| Footer | none | Logo, copyright with the current year, email link |

### Media

Every file below is in this project exactly as the original served it.

| File | Size | Used for | Notes |
| --- | --- | --- | --- |
| `wedding-stream/` | 910 x 512, 7:50, 64.3 MB | The film | Playlist, header file and 47 pieces |
| `curtis-dana.mp4` | 910 x 512, 7:50, 25.1 MB | Backup if the stream fails | Same picture size, more heavily compressed |
| `raymond-orchestra.mp4` | 1230 x 720, 58 s, 11.3 MB | Orchestra video | |
| `orchestra-poster.jpg` | 1230 x 720, 127 KB | Orchestra video poster | |
| `raymond-travel.webp` | 1536 x 1152, 193 KB | About photo | Most screens get a 960px copy (about 100 KB) |
| `curtis-dana.jpg` | 1280 x 720, 161 KB | Film card, player and link previews | The original loaded it from YouTube |
| `logo.png` | 512 x 512, 206 KB | Header, footer, home-screen icon | Header and footer use a 276px copy (32 KB) |
| `favicon.png` | 64 x 64, 7 KB | Browser tab icon | |
| `raymond-violin.webp` | 595 x 943, 32 KB | Nothing | The earlier About photo. Still on the original server but not on the page. Kept in `src/assets/unused/` and not published |

The videos are already compressed for the web, so compressing them again would only lose quality.

### Fonts

No font files. The design uses fonts already on the visitor's device: Arial (then Helvetica) and
Georgia (then Times New Roman).

### Behaviour

- Mobile menu: opens and closes, updates its accessible label, closes when a link is chosen.
- Film dialog: opens from the card and starts the film. Closes with the button, Escape or a click
  outside, which stops the film and returns focus to the card.
- Film playback: the stream first, then the smaller copy, then an error message.
- Consultation form: checks the required fields, then opens the visitor's own email app with a message
  addressed to `info@tuttimotion.com`. It sends nothing itself.
- Footer year fills in from the current date.
- Smooth scrolling, a sticky header, hover and focus styles, and reduced-motion support.
- Breakpoints at 930px, 790px and 520px.

### What depended on ChatGPT Sites

| Dependency | Now |
| --- | --- |
| Hosting | Any static host. Set up for Vercel |
| The host can't send part of a file, so the film was cut into pieces to make skipping work | Kept, because the pieces are also the better-quality copy. They work on any host |
| For the same reason, visitors couldn't skip ahead in the orchestra video | Works on Vercel, which can send part of a file |
| Unknown addresses showed the homepage | Rebuilt in `src/pages/404.astro` |
| Bot-check script the host injected into the page | Gone. It was not part of the site |
| Film still loaded from YouTube (external, not ChatGPT) | Stored in the project |
| Backend, database, accounts | None existed |

## Checklist

"Compared" means the original's exact files and this project were run side by side and measured by
script in Chrome. As a check on the script itself, the earlier migration was measured the same way, and
it reported thousands of differences.

### Content
- [x] Every heading, paragraph, label, button and link matches the original, apart from the note under
      the form, which changed later (see "Differences from the original")
- [x] Header, hero, approach, about, orchestra, process, contact and footer all present
- [x] Curtis & Dana film card and film dialog
- [x] Raymond You and Ali Hamza credits
- [x] Orchestra performance video with poster and caption
- [x] Three-step process
- [x] Consultation form with all 6 fields

### Media
- [x] Every original file present, unchanged, and loading
- [x] Film stream (playlist, header file, 47 pieces) and the smaller backup

### Design
- [x] Layout: every element compared at 30 widths from 320px to 2560px, including both sides of each
      breakpoint. No element moved
- [x] Colours, type, spacing, borders and shadows: every computed style compared. None differ, apart
      from the invisible image dimensions listed below. The stylesheet is the original file, apart from
      the rules for the film's size and the form's pop-up and messages, added after this comparison
      (see "Differences from the original")
- [x] The open menu, open film dialog and error message, and every control's hover, focus and pressed
      styles
- [x] Full-page screenshots at phone, tablet and desktop size, compared pixel by pixel. Only the two
      resized images and the video's own control bar differ, and not visibly

### Behaviour
- [x] Every navigation link lands on its section
- [x] Mobile menu
- [x] Film: opens, plays, skips, ends, all three ways to close, focus returns to the card
- [x] Film backup and error message, by blocking the files
- [x] Orchestra video plays and skips
- [x] Form: required fields and email format enforced, and the prepared email is identical to the
      original's, including accents, emoji and line breaks. This was before the form began sending
      requests itself (see "Differences from the original")
- [x] Form, now that it sends requests itself: a test request from a branch preview was delivered to
      `info@tuttimotion.com`, with replies going to the visitor. Incomplete requests and spam are
      refused, and if sending fails, the page says so and keeps what was typed
- [x] Unknown addresses show the homepage, with a proper "not found" status
- [x] Reduced motion, and a film picture that fails to load

### Independence and delivery
- [x] The page makes no request to ChatGPT Sites, YouTube or any other outside server. Only the form's
      function contacts one: Resend
- [x] Production build succeeds from a clean install, and `npm run dev` works
- [x] No console errors, no broken links, no missing files
- [x] Chrome, Firefox, and WebKit (Safari's engine) on a Mac. All three play the film
- [x] Accessibility check (axe) gives the same result as the original
- [x] ZIP unpacks and builds on its own
- [x] On the live site: every film file is identical to the one in this project, and the page files,
      film, orchestra video, mobile menu, forward from `www` and unknown addresses all work
- [x] The whole film fits at 16 screen sizes from 320 x 568 to 1920 x 1080, including phones held
      sideways

## Not tested

- **Firefox and Safari on the live site.** Both engines played the film on a Mac before publishing, but
  the live site was only checked in a browser that uses Chrome's engine.
- **Real phones and tablets.** Their layouts were checked at phone and tablet widths on a Mac.

## Differences from the original

Only the first two change what visitors see.

- The consultation form sends the request itself, through Resend, and confirms it with a pop-up. The
  original opened the visitor's own email app with a message filled in, which they then had to send. The
  note under the button changed to match, and there is a message for when sending fails.
- The film shrinks to fit short screens, such as a phone held sideways or a small laptop window. In the
  original it is taller than the screen there, and visitors have to scroll to see all of it.
- The logo and About photo are delivered at sensible sizes. The page's images total 422 KB instead of
  678 KB.
- The film still is stored here instead of loading from YouTube.
- Images state their dimensions, so the page doesn't shift while they load.
- Unknown addresses return "not found" to search engines. The original reported success for every
  address, including ones that never existed.
- The page has a canonical link and link-preview tags, so shared links show the title and the film
  still.

## Carried over unchanged

These are in the original too. They were left alone because this is a migration.

- In Safari, the red buttons fade in for a fifth of a second as the page loads.
- The accessibility check finds one issue, in three places: the spoken labels on the two logo links and
  the film card don't contain the words shown on screen, which can confuse voice control.

## Missing originals

- **The full-size Curtis & Dana film.** The original site only has it at 910 x 512. YouTube has it in
  up to 1080p, so the YouTube player in the earlier migration could look sharper than this one, mostly
  on large screens and in full screen.
- **Larger masters** of the film still (1280 x 720) and the orchestra clip (1230 x 720). Only needed if
  you want them sharper or bigger.

## Services and credentials

- A Vercel account on the Pro plan. Vercel's terms limit the free plan to non-commercial use.
- A GitHub account, to publish through.
- Access to the DNS settings for `tuttimotion.com`, only if they need changing.
- A Resend account, on the free plan, to send the form's emails. Its key is in Vercel as
  `RESEND_API_KEY`. The site needs no other keys or passwords.
