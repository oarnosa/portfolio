# orlandoarnosa.com

This is Orlando Arnosa's personal site. It is one page with an intro, his full work history and his contact links.

**Live:** [orlandoarnosa.com](https://orlandoarnosa.com)

## Stack

- [Next.js 16](https://nextjs.org/) with the App Router and React 19
- Plain CSS in one file, `app/globals.css`
- [Archivo](https://fonts.google.com/specimen/Archivo), a variable font loaded with `next/font`
- Vercel Analytics

## Develop

```bash
npm install
npm run dev   # http://localhost:3000
```

```bash
npm run build # production build
npm run start # serve the production build
```

## Check

All of these pass before a change ships.

```bash
npm run format    # Prettier
npm run lint      # ESLint with the strict typescript-eslint and Next.js rules
npm run typecheck
npm test          # Vitest and Testing Library
```

## Structure

```
app/
  layout.tsx            # font, page shell and analytics
  page.tsx              # intro, closing and footer
  not-found.tsx         # 404 page
  globals.css           # all styles
  manifest.ts, robots.ts, sitemap.ts
  icon.svg, favicon.ico, apple-icon.png
  opengraph-image.png   # link preview, 1200 by 630
components/
  experience.tsx        # the list of roles and the degree
  structured-data.tsx   # schema.org profile
lib/
  data.ts               # name, links, roles and degree
  metadata.ts           # title, description and link preview text
  types.ts
tests/
```

## Edit the content

- **Roles** are in `roles` in `lib/data.ts`, newest first. `tier` sets the size of the title. The tier `now` is for current roles and gives the row its lime background.
- **Name, title, description and links** are in `lib/data.ts` too. The page, the metadata and the structured data all read them from there.
- **The intro and the closing** are in `app/page.tsx`.
- **The years of experience** are in the intro and in the description, so change both.
- `tests/page.test.tsx` lists every role heading. Change it with the roles.

## Design

The colors are custom properties at the top of `app/globals.css`. The paper color is also in `lib/data.ts` for the browser bar and the manifest, so change both. The page is ink on a near-white paper, and lime marks only the current roles. The layout changes at 1800, 1400, 1200, 960, 760 and 480 px.

Every icon size comes from `app/icon.svg`.
