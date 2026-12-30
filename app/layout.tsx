import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./studio.css";
import { studio } from "./config/studio";
import { publicConfig } from './config/public';

const lato = localFont({
  src: [
    { path: "./fonts/lato-regular-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/lato-bold-latin.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(publicConfig.studioOrigin),
  title: `${studio.brand.name} — Sites et applications sur mesure`,
  description: "Sites internet, applications et solutions adaptées aux artistes, associations et indépendants. Découvrez les prototypes du studio et parlons de votre projet.",
  icons: { icon: "/logoDSteph.png", apple: "/logoDSteph.png" },
  robots: (process.env.DS_DEPLOYMENT === "preview" || process.env.VERCEL_ENV === "preview") ? {index:false,follow:false} : undefined,
  openGraph: {title:`${studio.brand.name} — Sites et applications sur mesure`,siteName:studio.brand.name,locale:'fr_FR',type:'website',images:[{url:'/studio/images/portfolio-prototype.webp',width:1440,height:900,alt:'Prototype de portfolio artiste'}]},
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={lato.className}>
      <body>
        {children}
      </body>
    </html>
  );
}
