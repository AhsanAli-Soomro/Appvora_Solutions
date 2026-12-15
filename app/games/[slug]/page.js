import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { games, getGame } from "@/data/games";

export function generateStaticParams() {
  return games.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const game = getGame(slug);
  return game ? { title: game.title, description: game.description } : {};
}

export default async function GameDetail({ params }) {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game) notFound();
  const live = game.status === "live" && game.storeUrl;

  return <section className="page-glow min-h-[70vh]">
    <div className="container-wide py-16 sm:py-24">
      <Link href="/games" className="text-sm font-bold text-cyan-700 hover:underline dark:text-cyan-300">← All games</Link>
      <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="art-grid relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-700/40 via-indigo-800/40 to-violet-800/50 text-[10rem] text-cyan-300">
          {game.image ? <Image src={game.image} alt={`${game.title} game logo`} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain" priority /> : game.symbol}
        </div>
        <div>
          <p className="eyebrow">{game.category}</p>
          <h1 className="mt-3 text-5xl font-black tracking-tight sm:text-6xl">{game.title}</h1>
          <span className="mt-6 inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">{live ? "Live on Google Play" : "In Development"}</span>
          <p className="mt-7 text-lg leading-8 text-slate-600 dark:text-slate-300">{game.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">{game.platforms.map((platform) => <span className="rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold dark:border-white/20" key={platform}>{platform}</span>)}</div>
          <div className="mt-9 flex flex-wrap gap-3">{live && <a className="button-primary" href={game.storeUrl} target="_blank" rel="noopener noreferrer">Open on Google Play ↗</a>}<Link className="button-secondary" href="/contact">Ask about this project →</Link></div>
        </div>
      </div>
      {game.screenshots?.length > 0 && <div className="mt-20">
        <p className="eyebrow">Inside the game</p>
        <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Screenshots</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-6 sm:justify-start">
          {game.screenshots.map((shot) => <div className="surface w-full max-w-[280px] overflow-hidden rounded-3xl shadow-xl shadow-indigo-900/10" key={shot.src}><Image src={shot.src} alt={shot.alt} width={941} height={1672} sizes="(max-width: 640px) 80vw, 280px" className="h-auto w-full" /></div>)}
        </div>
      </div>}
    </div>
  </section>;
}
