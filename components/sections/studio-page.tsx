import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { studio } from "@/app/config/studio";
import { offers } from "@/lib/parcours.mjs";
import { ContactFormSection } from "@/components/forms/contact-form-section";
import { ServicesCarousel } from "./services-carousel";
import { ProfileLink } from "./profile-link";
import { LoiziirProject } from "./loiziir-project";
import { DevicePreview } from "./device-preview";
import { DemoButton, TaxiDemoProvider } from "@/components/relation/taxi-demo";
import { RelationImage, StartingPrice } from "@/components/relation/presentation";
import StudioStephane from "./studio-stephane";
import { StudioRhythm } from "./studio-rhythm";
import { StudioHeadingMark } from "./studio-heading-mark";

const audienceOrder = ["artiste", "independant", "association"] as const;
export function StudioPage() {
  return (
    <StudioRhythm>
      <section
        className="ds-container ds-section audiences"
        id="publics"
        tabIndex={-1}
        aria-labelledby="audiences-title"
      >
        <h2 id="audiences-title" className="audience-heading">
          Que voulez-vous faire ?
        </h2>
        <div className="audience-grid">
          {audienceOrder.map((id) => {
            const audience = studio.audiences.find((item) => item.id === id)!;
            const contents = (
              <>
                <Image
                  src={audience.image}
                  alt=""
                  width={1122}
                  height={1402}
                  sizes="(max-width:767px) 105px, (max-width:1200px) 30vw, 370px"
                  style={{ objectPosition: audience.imagePosition }}
                />
                <div className="audience-copy">
                  <h3>{audience.title}<ArrowRight size={20} aria-hidden="true" /></h3>
                  <p>{audience.description}</p>
                </div>
              </>
            );
            return id === "artiste" ? (
              <Link className="audience-card" key={id} href="/portfolio-artiste">
                {contents}
              </Link>
            ) : (
              <ProfileLink key={id} profile={id}>
                {contents}
              </ProfileLink>
            );
          })}
        </div>
        <a className="audience-services" href="#studio">Voir tous les services <ArrowDown size={17} aria-hidden="true" /></a>
      </section>
      <section
        className="ds-container ds-section ds-reference-section projects-section"
        id="projets"
        tabIndex={-1}
        aria-labelledby="projects-title"
      >
        <p className="eyebrow projects-eyebrow">Les réalisations</p>
        <h2 id="projects-title" data-ds-line>{studio.projects.title}<StudioHeadingMark /></h2>
        <div className="project-grid">
          <article className="project-card" data-project="portfolio">
            <figure className="project-visual portfolio-visual">
              <DevicePreview />
            </figure>
            <div className="project-copy">
              <span className="project-type">Prototype en ligne</span>
              <h3>{studio.projects.items[0].title}</h3>
              <p>{studio.projects.items[0].description}</p>
              <dl className="project-prices">
                <div><dt>Page de présentation</dt><dd>{offers.presentation.amount} €</dd></div>
                <div><dt>Portfolio</dt><dd>à partir de {offers.portfolio.amount} €</dd></div>
              </dl>
              <div className="project-actions">
                <a className="ds-action" href={studio.portfolio.url} target="_blank" rel="noreferrer">
                  Voir le portfolio <ArrowUpRight aria-hidden="true" size={18} /><span className="sr-only"> (nouvel onglet)</span>
                </a>
                <Link className="ds-action ds-action--secondary" href="/portfolio-artiste#tarifs">
                  Voir les tarifs
                </Link>
              </div>
            </div>
          </article>
          <article className="project-card project-card--reverse">
            <figure className="project-visual">
              <RelationImage />
            </figure>
            <div className="project-copy">
              <span className="project-type">Simulation interactive</span>
              <h3>{studio.projects.items[1].title}</h3>
              <p>{studio.projects.items[1].description}</p>
              <div className="relation-price"><StartingPrice /></div>
              <div className="project-actions">
                <TaxiDemoProvider><DemoButton /></TaxiDemoProvider>
                <Link className="ds-action ds-action--secondary" href="/mise-en-relation">Découvrir l’offre</Link>
              </div>
            </div>
          </article>
          <LoiziirProject project={studio.projects.items[2]} />
        </div>
      </section>
      <section
        className="ds-container ds-section ds-reference-section services-section"
        id="studio"
        tabIndex={-1}
        aria-labelledby="services-title"
      >
        <p className="eyebrow">{studio.services.eyebrow}</p>
        <h2 id="services-title" data-ds-line>{studio.services.title}<StudioHeadingMark /></h2>
        <p id="exemples-solutions" className="section-intro">{studio.services.description}</p>
        <ServicesCarousel />
      </section>
      <StudioStephane />
      <section className="ds-container ds-section studio-faq" aria-labelledby="questions-title">
        <h2 id="questions-title">Quelques questions pour commencer.</h2>
        <details>
          <summary>Par où commencer ?</summary>
          <p>Décrivez votre activité et le résultat recherché, même sans cahier des charges.</p>
        </details>
        <details>
          <summary>Site ou application ?</summary>
          <p>Un site présente votre activité. Une application peut aussi gérer des réservations ou des échanges.</p>
        </details>
        <details>
          <summary>Comment connaître le prix ?</summary>
          <p>
            Décrivez votre projet pour obtenir une proposition adaptée.{" "}
            <Link href="/portfolio-artiste#tarifs">Voir les tarifs Portfolio artiste</Link>.
          </p>
        </details>
      </section>
      <section className="ds-container ds-section contact-section" id="contact" tabIndex={-1} aria-label="Contact">
        <ContactFormSection title={studio.contact.title} description={studio.contact.description} />
      </section>
    </StudioRhythm>
  );
}
