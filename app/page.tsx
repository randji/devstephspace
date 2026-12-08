import HeroBanner from "@/components/store/Herobanner";
import { StudioPage } from "@/components/sections/studio-page";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return <>
    <a className="skip-link" href="#publics">Aller au contenu</a>
    <HeroBanner />
    <div className="ds-relief-background">
      <main><StudioPage /></main>
      <Footer />
    </div>
  </>;
}
