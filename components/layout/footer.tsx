import Link from "next/link";
import { studio } from "@/app/config/studio";

export function Footer() {
  return <footer className="ds-container studio-footer">
    <p>{studio.footer.description}<small>© {new Date().getFullYear()} {studio.brand.name}</small></p>
    <nav aria-label="Pied de page"><Link href="/#contact">Contact</Link><Link href="/mentions-legales">Mentions légales</Link></nav>
  </footer>;
}
