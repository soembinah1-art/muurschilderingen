# Muurschilderingen

Portfolio site for commissioning murals ("muurschilderingen"). It shows existing work so that visitors get in touch to commission a mural of their own. Design and content choices should serve those two things: showing the murals well, and making it easy to enquire.

Built with Astro as a fully static site and hosted on Netlify. Site text is in Dutch (`lang="nl"`).

The site is a one-page portfolio for Soe Stein: opener with a wall colour picker, one wall or 360 degrees, gallery, way of working, about and an enquiry form. There is also a thank-you page (`/bedankt/`) and a 404 page. Each homepage section is a component in `src/components/`.

## Git workflow

- Always commit directly to `main` and push to `origin/main`. Don't create feature branches or pull requests.
- Push finished work without asking first. Netlify builds and deploys every push to `main`, so a push updates the live site.
- Before pushing, run `npm run check` and `npm run build`. Both must pass.
- Never force-push.

## Conventions

- Every page uses `src/layouts/Layout.astro`, which sets the title, description and social tags.
- Styling is plain CSS. Global styles are in `src/styles/global.css`; page or component styles go in that file's `<style>` block.
- Put photos in `src/assets/` and render them with Astro's `<Image />` so they are optimised. Use `public/` only for files that must be served unchanged.
- Mural photos are in `src/assets/murals/`. Their captions, alt text, gallery rows and opener colours are in `src/data/murals.ts`; add new work there.
- Positioning: "stap in een schilderij", work between art and interior design, from a single wall to a full 360-degree room.
- Site copy is written in the first person and addresses the visitor as "je".
- The enquiry form uses Netlify Forms, which reads it from the built HTML. Form detection must be enabled in the Netlify dashboard.
- `src/assets/logo.svg` is the handwritten logo, traced from Soe's own lettering. It takes the text colour of its surroundings.
- Fonts are configured in `astro.config.mjs` and served from our own domain.
- Netlify settings belong in `netlify.toml`, and the Node version in `.nvmrc`.
- Don't run `npm audit fix --force`: it downgrades Astro to an old major version.

## Astro reference

@AGENTS.md
