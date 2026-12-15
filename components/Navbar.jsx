"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
  ["Home", "/"], ["Games", "/games"], ["About", "/about"],
  ["Contact", "/contact"], ["Privacy Policy", "/privacy-policy"], ["Terms", "/terms"],
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-slate-50/90 backdrop-blur-xl dark:border-white/10 dark:bg-[#080b18]/90">
    <div className="container-wide flex h-[72px] items-center justify-between gap-5">
      <Link href="/" onClick={() => setOpen(false)} className="relative block h-12 w-[172px] shrink-0 overflow-hidden rounded-lg bg-white sm:h-14 sm:w-[210px] dark:bg-transparent" aria-label="Appvora Solutions home">
        <Image src="/appvora-logo.png" alt="Appvora Solutions" fill sizes="(max-width: 640px) 172px, 210px" className="object-cover object-center dark:hidden" priority />
        <Image src="/appvora-logo-dark-transparent.png" alt="Appvora Solutions" fill sizes="(max-width: 640px) 172px, 210px" className="hidden object-cover object-center dark:block" priority />
      </Link>
      <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">{links.map(([label, href]) => <Link key={href} href={href} className={`text-sm font-semibold transition hover:text-cyan-600 dark:hover:text-cyan-300 ${pathname === href ? "text-cyan-600 dark:text-cyan-300" : "text-slate-600 dark:text-slate-300"}`}>{label}</Link>)}</nav>
      <div className="flex items-center gap-2"><ThemeToggle /><button type="button" onClick={() => setOpen(!open)} className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-xl lg:hidden dark:border-white/15 dark:bg-white/5" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu">{open ? "×" : "☰"}</button></div>
    </div>
    {open && <nav id="mobile-menu" aria-label="Mobile navigation" className="container-wide grid gap-1 border-t border-slate-200 py-3 lg:hidden dark:border-white/10">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${pathname === href ? "bg-cyan-500/10 text-cyan-600 dark:text-cyan-300" : "text-slate-700 dark:text-slate-200"}`}>{label}</Link>)}</nav>}
  </header>;
}
