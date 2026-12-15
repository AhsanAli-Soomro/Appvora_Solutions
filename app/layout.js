import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const siteUrl = "https://appvorasolutions.vercel.app";
export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Appvora Solutions | Games & Interactive Software", template: "%s | Appvora Solutions" },
  description: "Appvora Solutions creates mobile games, interactive experiences, and software solutions with a focus on polished design and smooth performance.",
  openGraph: { type: "website", locale: "en_US", url: siteUrl, siteName: "Appvora Solutions", title: "Appvora Solutions | Games & Interactive Software", description: "Mobile games, interactive experiences, and software solutions built for what’s next." },
  twitter: { card: "summary_large_image", title: "Appvora Solutions", description: "Games and interactive software built for what’s next." },
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }) {
  return <html lang="en" className="dark" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('appvora-theme');if(t==='light')document.documentElement.classList.remove('dark')}catch(e){}` }} /></head><body className="min-h-screen"><div className="flex min-h-screen flex-col"><Navbar /><main className="flex-1">{children}</main><Footer /></div></body></html>;
}
