// Add a game here when its title, artwork and store URL are ready.
// Use status: "live" and a real storeUrl to show a store button.
export const games = [
  {
    slug: "arrow-out",
    title: "Arrow Out: Puzzle Game",
    category: "Mobile puzzle game",
    platforms: ["Android", "Google Play"],
    description: "A relaxing offline puzzle game where you plan each move and guide every arrow safely off the board.",
    status: "live",
    storeUrl: "https://play.google.com/store/apps/details?id=com.ahsstudio.arrowout",
    image: "/games/arrow-out/logo.png",
    screenshots: [
      { src: "/games/arrow-out/hints.png", alt: "Arrow Out level with a highlighted hint" },
      { src: "/games/arrow-out/skins.png", alt: "Arrow Out customization screen with arrow skins" },
    ],
    accent: "cyan",
    symbol: "➤",
  },
  {
    slug: "dead-trail-sector-7",
    title: "Dead Trail: Sector 7",
    category: "Tactical 3D FPS",
    platforms: ["Unity 6", "3D FPS"],
    description: "A tactical first-person shooter project with modular weapons, built in Unity 6 using URP.",
    status: "development",
    storeUrl: null,
    accent: "violet",
    symbol: "✚",
  },
];

export const getGame = (slug) => games.find((game) => game.slug === slug);
