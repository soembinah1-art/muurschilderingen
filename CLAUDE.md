# Muurschilderingen

Portfolio site for commissioning murals ("muurschilderingen"). It shows existing work so that visitors get in touch to commission a mural of their own. Design and content choices should serve those two things: showing the murals well, and making it easy to enquire.

Built with Astro as a fully static site and hosted on Netlify. Site text is in Dutch (`lang="nl"`).

The site is at the setup stage: a placeholder homepage and a 404 page. Update this file as the pages and content take shape.

## Git workflow

- Always commit directly to `main` and push to `origin/main`. Don't create feature branches or pull requests.
- Push finished work without asking first. Netlify builds and deploys every push to `main`, so a push updates the live site.
- Before pushing, run `npm run check` and `npm run build`. Both must pass.
- Never force-push.

## Conventions

- Every page uses `src/layouts/Layout.astro`, which sets the title, description and social tags.
- Styling is plain CSS. Global styles are in `src/styles/global.css`; page or component styles go in that file's `<style>` block.
- Put photos in `src/assets/` and render them with Astro's `<Image />` so they are optimised. Use `public/` only for files that must be served unchanged.
- Netlify settings belong in `netlify.toml`, and the Node version in `.nvmrc`.
- Don't run `npm audit fix --force`: it downgrades Astro to an old major version.

## Astro reference

@AGENTS.md
