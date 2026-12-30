# Muurschilderingen

Static website built with [Astro](https://docs.astro.build), hosted on Netlify.

## Commands

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start the dev server at `localhost:4321`    |
| `npm run check`   | Type-check the project                      |
| `npm run build`   | Build the site to `dist/`                   |
| `npm run preview` | Preview the built site locally              |

## Structure

- `src/pages/`: each file is a page
- `src/layouts/`: shared page shell (head, metadata)
- `src/styles/`: global styles
- `public/`: files served as they are, such as the favicon

## Deployment

Netlify reads its build settings from `netlify.toml` and its Node version from `.nvmrc`.
