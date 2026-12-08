import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./studio.css";
import { studio } from "./config/studio";

const lato = localFont({
  src: [
    { path: "./fonts/lato-regular-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/lato-bold-latin.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${studio.brand.name} — Sites et applications sur mesure`,
  description: "Sites internet, applications et solutions adaptées aux artistes, associations et indépendants. Découvrez les prototypes du studio et parlons de votre projet.",
  icons: { icon: "/logoDSteph.png", apple: "/logoDSteph.png" },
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
