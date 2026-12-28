import HeroBanner from "@/components/store/Herobanner";
import { StudioPage } from "@/components/sections/studio-page";
import { Footer } from "@/components/layout/footer";
import { publicConfig } from "./config/public";
import "./studio-rhythm.css";

export const metadata = {
  alternates: { canonical: publicConfig.studioOrigin + "/" },
  openGraph: {
    siteName: publicConfig.brand,
    title: `${publicConfig.brand} — Sites et applications sur mesure`,
    images: ["/studio/demo/desktop.webp"],
    url: publicConfig.studioOrigin + "/",
  },
};

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#publics">
        Aller au contenu
      </a>
      <HeroBanner />
      <div className="ds-relief-background">
        <main>
          <StudioPage />
        </main>
        <Footer />
      </div>
    </>
  );
}
