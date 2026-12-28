import type { Metadata } from "next";
import { publicConfig } from "@/app/config/public";
import { Footer } from "@/components/layout/footer";
import { PortfolioNavigation } from "@/components/sections/portfolio-navigation";
import { StudioRhythm } from "@/components/sections/studio-rhythm";
import { StudioHeadingMark } from "@/components/sections/studio-heading-mark";
import { ContactLink } from "@/components/contact/contact-link";
import { DemoButton, TaxiDemoProvider, Showroom } from "@/components/relation/taxi-demo";
import { RelationImage, StartingPrice, monthly, setup } from "@/components/relation/presentation";
import { Metiers } from "./metiers";
import { ContactAddress } from "./contact-address";
import "../studio-rhythm.css";
import "./offre.css";

const title = `Application de mise en relation personnalisée | ${publicConfig.brand}`;
const description =
  `Centralisez les demandes, attribuez les prestations et facilitez les échanges avec votre réseau. Testez la démo Taxi Entre Nous et découvrez les tarifs ${publicConfig.brand}.`;
const url = publicConfig.studioOrigin + "/mise-en-relation";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: publicConfig.brand,
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/ds-relation/connexion.webp",
        width: 1199,
        height: 1312,
        alt: `Application de mise en relation ${publicConfig.brand}`,
      },
    ],
  },
};
const euros = (amount: number) => amount.toLocaleString("fr-FR") + " €";

export default function Page() {
  return (
    <>
      <div className="ds-relation" id="haut">
        <a href="#solution" className="skip">
          Aller au contenu
        </a>
        <PortfolioNavigation relation />
        <TaxiDemoProvider>
          <StudioRhythm>
            <main>
              <section tabIndex={-1} id="solution" className="intro">
                <div className="wrap hero">
                  <div className="copy">
                    <p className="label">Application de mise en relation</p>
                    <h1>
                      Vous avez le service. <br />
                      <em>
                        J’ai la solution <br />
                        technique.
                      </em>
                    </h1>
                    <p className="lead">
                      Je crée votre application personnalisée pour que vos clients puissent réserver un
                      service et échanger directement avec les prestataires de votre réseau.
                    </p>
                    <div className="actions">
                      <a className="ds-amber" href="#metiers">
                        Découvrir la solution
                      </a>
                      <DemoButton />
                    </div>
                    <a className="hint" href="#tarifs">
                      <StartingPrice />
                    </a>
                  </div>
                  <RelationImage hero />
                </div>
              </section>
              <section tabIndex={-1} className="wrap block" id="metiers">
                <div className="center">
                  <p className="label">Votre métier, vos règles, votre application</p>
                  <h2>
                    Une solution, <em>de nombreuses possibilités.</em>
                  </h2>
                  <p>Choisissez une activité pour voir comment se déroule une réservation.</p>
                </div>
                <Metiers />
              </section>
              <section tabIndex={-1} id="taxi">
                <div className="wrap case block">
                  <Showroom />
                  <div className="story">
                    <p className="label">Un exemple concret</p>
                    <h2 data-ds-line>
                      Taxi Entre Nous
                      <StudioHeadingMark />
                    </h2>
                    <p>
                      Comment organiser les courses quand toutes les demandes arrivent dans un groupe de
                      discussion ?
                    </p>
                    <p>
                      Avec Taxi Entre Nous, chaque trajet a son propre fil de discussion. Dès qu’un chauffeur
                      accepte la course, les autres voient qu’elle est prise. Le passager et son chauffeur
                      peuvent alors convenir du lieu de rendez-vous.
                    </p>
                    <DemoButton>Découvrir le prototype</DemoButton>
                    <small>Simulation interactive, sans réservation réelle.</small>
                  </div>
                </div>
              </section>
              <section tabIndex={-1} id="tarifs" className="wrap block">
                <div className="center">
                  <p className="label">Les tarifs</p>
                  <h2>
                    Un abonnement <em>pour votre réseau.</em>
                  </h2>
                </div>
                <div data-ds-entry>
                  <div className="offer" data-ds-entry-content>
                    <div className="price">
                      <h3>Formule Standard</h3>
                      <p>Pour un service et jusqu’à 20 prestataires.</p>
                      <span>À partir de</span>
                      <p className="amount">
                        <strong>{monthly} €</strong> / mois
                      </p>
                      <p className="fee">
                        + <b>{setup} €</b> de mise en service, une seule fois.
                      </p>
                      <ContactLink className="ds-amber" need="relation">
                        Discutons de votre projet
                      </ContactLink>
                    </div>
                    <div className="includes">
                      <h3>Ce que comprend l’offre</h3>
                      <h4>À la mise en service</h4>
                      <ul>
                        <li>Personnalisation de votre logo, de vos couleurs et de vos textes</li>
                        <li>Un formulaire adapté à votre métier</li>
                        <li>Configuration du réseau et accompagnement à la prise en main</li>
                      </ul>
                      <h4>Avec l’abonnement mensuel</h4>
                      <ul>
                        <li>Application web accessible par lien</li>
                        <li>Demandes, notifications web et attribution à un prestataire</li>
                        <li>
                          Messagerie interne et espace administrateur pour gérer les comptes et les
                          réservations
                        </li>
                        <li>Hébergement, sauvegardes et maintenance corrective</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="faq">
                  <details>
                    <summary>Combien prévoir la première année ?</summary>
                    <p>
                      Au tarif de départ, comptez {euros(monthly * 12 + setup)} pour douze mois, mise en
                      service incluse. Ensuite, l’abonnement revient à {euros(monthly * 12)} pour douze mois
                      au même tarif. Les options éventuelles sont chiffrées avant le lancement.
                    </p>
                  </details>
                  <details>
                    <summary>Mes clients doivent-ils installer une application ?</summary>
                    <p>
                      Ils ouvrent un lien sur leur téléphone ou leur ordinateur. Selon l’appareil, l’ajout à
                      l’écran d’accueil et une autorisation peuvent être nécessaires pour recevoir les
                      notifications web.
                    </p>
                  </details>
                  <details>
                    <summary>Et si mon activité demande des fonctions particulières ?</summary>
                    <p>
                      Plus de 20 prestataires, plusieurs services, paiement en ligne, SMS ou règles
                      d’attribution particulières ? Je vous propose un devis adapté. Pour Taxi Entre Nous, par
                      exemple, la recherche dure cinq minutes et l’administrateur peut la relancer en cas de
                      désistement.
                    </p>
                  </details>
                </div>
              </section>
              <section tabIndex={-1} id="contact">
                <div className="wrap center">
                  <p className="label">Parlons de votre projet</p>
                  <h2>Vous avez un service à proposer ?</h2>
                  <p>
                    Décrivez-moi votre activité, le nombre de prestataires et la façon dont vous gérez vos
                    demandes aujourd’hui.
                  </p>
                  <ContactLink className="ds-amber" need="relation">
                    Écrire à Stéphane
                  </ContactLink>
                  <ContactAddress />
                </div>
              </section>
            </main>
          </StudioRhythm>
        </TaxiDemoProvider>
      </div>
      <Footer contactHref="/?besoin=relation#contact-form" />
    </>
  );
}
