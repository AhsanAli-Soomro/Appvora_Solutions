# Appvora Solutions

Next.js App Router website for Appvora Solutions, built with JavaScript and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Use `npm run lint` and `npm run build` before deployment.

## Add a game

Edit `data/games.js`. Give each game a unique `slug`, title, description, platform list, status, and optional `storeUrl`. Set `status: "live"` and provide a real `storeUrl` to display its Google Play button. The game page at `/games/[slug]` is generated automatically.

The showcase currently includes Arrow Out with its verified Google Play link and Dead Trail: Sector 7 as an in-development project.

## Contact form

The form validates entries and opens a prefilled email draft addressed to `appvorasolutions@gmail.com`. The visitor must send the draft in their email app. This requires no server secret or third-party mail service.
# Appvora_Solutions
