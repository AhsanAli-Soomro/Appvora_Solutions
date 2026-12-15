import { games } from "@/data/games";
const base = "https://appvorasolutions.vercel.app";
export default function sitemap() { return ["", "/games", "/about", "/contact", "/privacy-policy", "/terms", ...games.map(({ slug }) => `/games/${slug}`)].map((path) => ({ url: `${base}${path}`, lastModified: new Date(), changeFrequency: path === "" ? "monthly" : "yearly", priority: path === "" ? 1 : 0.7 })); }
