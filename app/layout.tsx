import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "./globals.css";
import "./studio.css";
import { studio } from "./config/studio";

const lato = Lato({
  subsets: ["latin"], // ou ['latin-ext'] si besoin
  weight: ["400", "700", "900"],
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
