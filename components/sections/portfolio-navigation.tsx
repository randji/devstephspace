import Image from "next/image";
import Link from "next/link";
import { studio } from "@/app/config/studio";
import content from "@/app/config/portfolio-content.json";
import { StudioMenu } from "./studio-menu";

export function PortfolioNavigation({ relation = false }: { relation?: boolean }) {
  const contact = relation ? "/?besoin=relation#contact-form" : "#contact-portfolio";
  const sections = relation
    ? [
        { href: "#solution", label: "La solution" },
        { href: "#metiers", label: "Les métiers" },
        { href: "#taxi", label: "Taxi Entre Nous" },
        { href: "#tarifs", label: "Les tarifs" },
      ]
    : content.navigation;

  return (
    <header className="studio-header">
      <Link className="studio-brand" href="/" aria-label={`${studio.brand.name}, accueil`}>
        <Image src={studio.brand.logo} alt="" width={337} height={353} />
        <span>{studio.brand.name}</span>
      </Link>
      <nav className="studio-links" aria-label="Sur cette page">
        {sections.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
        <a className="ds-action" href={contact}>Parlons de votre projet</a>
      </nav>
      <StudioMenu page={relation ? "relation" : "portfolio"} sections={sections} contact={contact} />
    </header>
  );
}
