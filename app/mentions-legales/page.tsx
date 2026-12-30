import type { Metadata } from "next";
import Link from "next/link";
import { studio } from "@/app/config/studio";
import { publicContactConfiguration } from "@/lib/contact/server.mjs";
import { publicConfig } from "@/app/config/public";
const title = `Mentions légales — ${publicConfig.brand}`;
export const metadata: Metadata = {
  title,
  openGraph: {
    siteName: publicConfig.brand,
    title,
    url: "/mentions-legales",
    images: ["/studio/demo/desktop.webp"],
  },
  alternates: { canonical: publicConfig.studioOrigin + "/mentions-legales" },
};
export default function LegalPage() {
  const config = publicContactConfiguration();
  return (
    <main className="ds-container legal-page">
      <Link href="/" className="text-link">
        Retour au studio
      </Link>
      <h1>Mentions légales et données</h1>
      <h2>Éditeur</h2>
      <p>Stéphane Soilihi — {studio.brand.name}.</p>
      <p>
        Le statut professionnel, l’adresse professionnelle et l’immatriculation de l’éditeur restent à confirmer et
        à compléter avant toute campagne commerciale.
      </p>
      {config.email ? (
        <p>
          Contact <a href={"mailto:" + config.email}>{config.email}</a>
        </p>
      ) : (
        <p>
          Adresse de contact de référence : {studio.contact.referenceEmail}. Son fonctionnement reste à confirmer ;
          cette adresse n’est pas utilisée pour un envoi automatique dans la configuration actuelle.
        </p>
      )}
      <h2>Hébergement</h2>
      <p>
        {process.env.DS_DEPLOYMENT ? (
          process.env.DS_HOSTING_LABEL || "Environnement de préproduction de DS Studio Web."
        ) : (
          <>Vercel, Inc. — <a href="https://vercel.com">vercel.com</a>.</>
        )}
      </p>
      <h2 id="donnees">Contact et données</h2>
      {config.mode === "live" ? (
        <>
          <p>
            Le formulaire transmet votre nom, e-mail, téléphone facultatif, choix et message au service Resend, pour
            permettre à Stéphane de traiter votre demande. Aucun message commercial ou copie automatique n’est
            envoyé au visiteur.
          </p>
          <p>
            Le destinataire est l’éditeur. Les demandes acceptées sont reçues dans sa messagerie. La durée de
            conservation et les informations relatives à l’exercice des droits doivent être précisées par l’éditeur
            avant activation commerciale.
          </p>
        </>
      ) : config.mode === "test" ? (
        <p>
          Le transport fonctionne en mode de test local : aucune demande n’est transmise à une messagerie. Les
          réponses de test ne constituent pas une réception réelle.
        </p>
      ) : (
        <p>
          L’envoi serveur est désactivé. Les champs servent uniquement à préparer un texte à copier
          {config.email ? " ou un brouillon à envoyer depuis votre propre messagerie" : ""}. Aucun message n’est
          envoyé par ce site dans ce mode.
        </p>
      )}
      <p>
        Le site ne sauvegarde pas le message dans le stockage du navigateur et ne consigne pas les coordonnées ou le
        message dans ses journaux applicatifs. Le service d’envoi, lorsqu’il est activé, conserve temporairement des
        empreintes techniques et des états pour limiter les doublons et la fréquence des demandes.
      </p>
      <h2>Visuels et projets</h2>
      <p>
        Les projets présentés sont des prototypes. Les scènes de publics et l’atelier sont des illustrations
        générées ; elles ne constituent ni des références clients ni un portrait de Stéphane. Le portfolio est
        montré avec des captures réelles de la démonstration. Les droits et crédits des médias de démonstration
        restent à confirmer avant une diffusion commerciale.
      </p>
    </main>
  );
}
