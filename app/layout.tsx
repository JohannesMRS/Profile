import type { Metadata, Viewport } from "next";
import { Newsreader, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-newsreader", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  title: "Johannes Mario Rafael Sibarani",
  description: "Portfolio of Johannes Mario Rafael Sibarani, web developer from Medan.",
  icons: { icon: "/favicon.svg" },
};

/**
 * Runs before first paint: marks JS for the reveal styles and picks the language
 * (saved choice, else the browser's Indonesian, else English) and the theme (saved choice,
 * else the system setting) so neither text nor colours flicker.
 */
const BOOT = `(function(d){d.classList.add('js');var l;try{l=localStorage.getItem('lang')}catch(e){}if(l!=='en'&&l!=='id'){l=/^id\\b/i.test(navigator.language||'')?'id':'en'}d.lang=l;var t;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}d.dataset.theme=t})(document.documentElement)`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0a09" },
    { media: "(prefers-color-scheme: light)", color: "#f2ece2" },
  ],
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${newsreader.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
