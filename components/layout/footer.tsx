import Link from "next/link";
import Image from "next/image";
import { studio } from "@/app/config/studio";

export function Footer({ contactHref = "/#contact" }: { contactHref?: string }) {
  return <footer className="ds-container studio-footer">
    <div className="footer-brand"><Image src={studio.brand.logo} alt="DS" width={337} height={353} />
      <p>{studio.footer.description}<small>© {new Date().getFullYear()} {studio.brand.name}</small></p>
    </div>
    <a className="footer-email" href={`mailto:${studio.contact.email}`}>{studio.contact.email}</a>
    <nav aria-label="Pied de page"><Link href={contactHref}>Contact</Link><Link href="/mentions-legales">Mentions légales</Link></nav>
  </footer>;
}
