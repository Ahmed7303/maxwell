# MAXWELL MANAGEMENT — website

Static site on [Astro](https://astro.build) + Tailwind CSS v4 + GSAP.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # → dist/
```

## Languages

English lives at the root (`/contact`), Russian and Latvian under `/ru/…` and `/lv/…`.
Every page is one file in `src/pages/[...lang]/` that renders a view from `src/views/` for each language.

- Interface strings: `src/i18n/ui.ts` (keys must exist in all three languages — TypeScript checks this).
- Language helpers (`localizePath`, `tr`, …): `src/i18n/config.ts`.

## Where the content lives

| What | File |
| --- | --- |
| Company contacts, requisites, office hours | `src/config/site.ts` |
| Contact form service (Web3Forms key) | `src/config/site.ts` → `contactForm` |
| Industries and their product range | `src/data/industries.ts` |
| Chemical products (FCLS, LA-M, CMC) | `src/data/products.ts` |
| Partners | `src/data/partners.ts` (logos go to `public/partners/`) |

Values still marked `TODO` are placeholders.

## Contact form

The form works without a server. While `contactForm.accessKey` is empty it opens the visitor's
mail app with a prepared letter to info@mmngmt.lv. To receive submissions directly, create a free
access key on [web3forms.com](https://web3forms.com) and put it into `contactForm.accessKey`.
Links like `/contact?topic=quote&product=FCLS` pre-fill the form.
