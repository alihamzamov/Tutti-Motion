import { defineConfig } from 'astro/config';

// The public address, used for the canonical link and link previews. Vercel supplies the
// project's production domain by itself; SITE_URL overrides it. With neither (a local
// build), those tags are left out.
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: process.env.SITE_URL || (vercelDomain ? `https://${vercelDomain}` : undefined),
  // Treat line breaks between words and tags as spaces, the way plain HTML does.
  // Astro's default would drop them.
  compressHTML: true,
  vite: {
    build: {
      // The minifier rewrites the media queries into a form that iOS 16.3 and older ignore,
      // which would show phones the desktop layout. It would only save 0.4 KB.
      cssMinify: false,
    },
  },
});
