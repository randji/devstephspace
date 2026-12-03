import type { Metadata } from "next";
import Link from "next/link";
import { studio } from "@/app/config/studio";

export const metadata: Metadata = { title: "Mentions légales — DEV-STEPH" };

export default function LegalPage() {
  return <main className="ds-container legal-page">
    <Link href="/" className="text-link">Retour au studio</Link>
    <h1>Mentions légales</h1>
    <h2>Éditeur du prototype</h2>
    <p>Stéphane Soilihi — {studio.brand.name}, nom provisoire du studio.</p>
    <p>Contact : <a href={`mailto:${studio.contact.email}`}>{studio.contact.email}</a>.</p>
    <p>Cette version est un prototype. Les informations professionnelles de l’éditeur (statut, adresse et immatriculation) restent à compléter avant sa publication.</p>
    <h2>Hébergement prévu</h2><p>Vercel, Inc. — <a href="https://vercel.com">vercel.com</a>.</p>
    <h2>Contact et données</h2><p>Le formulaire prépare un brouillon dans votre propre messagerie. Le site ne stocke pas le contenu du formulaire et ne transmet aucun message automatiquement. L’envoi dépend de votre logiciel et de votre fournisseur de messagerie.</p>
    <h2>Visuels et projets</h2><p>Les projets présentés sont des prototypes. Le concept Taxi entre nous, les scènes de publics et l’atelier sont des illustrations générées ; ils ne constituent ni des références clients ni des photographies de l’équipe. Le portfolio est montré par une capture de son prototype réel.</p>
  </main>;
}
