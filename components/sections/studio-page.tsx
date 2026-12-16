import Image from "next/image";
import Link from "next/link";
import { studio } from "@/app/config/studio";
import { offers } from "@/lib/parcours.mjs";
import { ContactFormSection } from "@/components/forms/contact-form-section";
import { ContactLink } from "@/components/contact/contact-link";
import { ServicesCarousel } from "./services-carousel";
import { ProfileLink } from "./profile-link";
import { DevicePreview } from "./device-preview";
import { DemoButton, TaxiDemoProvider } from "@/components/relation/taxi-demo";
import { RelationImage, StartingPrice } from "@/components/relation/presentation";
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
          Votre univers. Vos projets.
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
                  sizes="(max-width:767px) 42vw, 350px"
                  style={{ objectPosition: audience.imagePosition }}
                />
                <div className="audience-copy">
                  <h3>{audience.title}</h3>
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
      </section>
      <section
        className="ds-container ds-section ds-reference-section projects-section"
        id="projets"
        tabIndex={-1}
        aria-labelledby="projects-title"
      >
        <p className="eyebrow projects-eyebrow">Les réalisations</p>
        <h2 id="projects-title" data-ds-line>{studio.projects.title.endsWith("à découvrir.") ? <>{studio.projects.title.slice(0, -12)}<span className="ds-title-accent">à découvrir.</span></> : studio.projects.title}<StudioHeadingMark /></h2>
        <div className="project-grid">
          <article className="project-card">
            <figure className="project-visual portfolio-visual">
              <DevicePreview />
              <figcaption>Prototype — aperçus réels de la démo danse</figcaption>
            </figure>
            <div className="project-copy">
              <h3 data-ds-line>{studio.projects.items[0].title}<StudioHeadingMark /></h3>
              <p>{studio.projects.items[0].description}</p>
              <dl className="project-prices">
                <div><dt>Page de présentation</dt><dd>dès {offers.presentation.amount} €</dd></div>
                <div><dt>Portfolio</dt><dd>à partir de {offers.portfolio.amount} €</dd></div>
              </dl>
              <div className="project-actions">
                <a className="project-button" href={studio.portfolio.url} target="_blank" rel="noreferrer">
                  Voir le prototype<span className="sr-only"> (nouvel onglet)</span>
                </a>
                <Link className="project-button" href="/portfolio-artiste">
                  Découvrir les formules Portfolio artiste
                </Link>
              </div>
            </div>
          </article>
          <article className="project-card project-card--reverse">
            <figure className="project-visual">
              <RelationImage />
            </figure>
            <div className="project-copy">
              <h3 data-ds-line>{studio.projects.items[1].title}<StudioHeadingMark /></h3>
              <p>{studio.projects.items[1].question}</p>
              <p>{studio.projects.items[1].description}</p>
              <div className="relation-price"><StartingPrice /></div>
              <div className="project-actions">
                <Link className="ds-amber" href="/mise-en-relation">Découvrir la solution</Link>
                <TaxiDemoProvider><DemoButton /></TaxiDemoProvider>
              </div>
            </div>
          </article>
          <article className="project-card">
            <figure className="project-visual conception-visual">
              <div className="conception-board">
                <div>
                  <Image
                    src={studio.method.image}
                    width={1448}
                    height={1086}
                    alt="Croquis illustratif d’une interface dans un carnet"
                    sizes="(max-width:767px) 40vw, 260px"
                  />
                  <span>Le croquis</span>
                </div>
                <span className="conception-arrow" aria-hidden="true">
                  →
                </span>
                <div>
                  <Image
                    src={studio.portfolio.image}
                    width={1440}
                    height={900}
                    alt="Interface réelle du prototype Portfolio artiste"
                    sizes="(max-width:767px) 40vw, 260px"
                  />
                  <span>L’interface</span>
                </div>
              </div>
              <figcaption>Planche de conception — illustration et capture réelle</figcaption>
            </figure>
            <div className="project-copy">
              <h3 data-ds-line>{studio.projects.items[2].title}<StudioHeadingMark /></h3>
              <p>{studio.projects.items[2].description}</p>
              <div className="project-actions">
                <ContactLink need="ensemble" className="project-button">
                  Parlons de votre projet
                </ContactLink>
              </div>
            </div>
          </article>
        </div>
        <div className="project-bridge"><p className="solutions-context" id="exemples-solutions">
          Ces prototypes illustrent des outils à adapter à votre activité, y compris pour une association.
        </p>
        <div className="project-actions">
          <ContactLink need="solutions" className="project-button">
            Parler d’une solution pour mon activité
          </ContactLink>
        </div></div>
      </section>
      <section
        className="ds-container ds-section ds-reference-section services-section"
        id="studio"
        tabIndex={-1}
        aria-labelledby="services-title"
      >
        <p className="eyebrow">{studio.services.eyebrow}</p>
        <h2 id="services-title" data-ds-line>{studio.services.title}<StudioHeadingMark /></h2>
        <p className="section-intro">{studio.services.description}</p>
        <div data-ds-entry><div data-ds-entry-content><ServicesCarousel /></div></div>
      </section>
      <section
        className="ds-container ds-section ds-reference-section method-grid"
        id="stephane"
        tabIndex={-1}
        aria-labelledby="method-title"
      >
        <figure className="method-image">
          <Image
            src={studio.method.image}
            alt="Illustration d’atelier, et non portrait de Stéphane"
            width={1448}
            height={1086}
            sizes="(max-width:767px) 90vw, 400px"
          />
          <figcaption>Illustration de conception</figcaption>
        </figure>
        <div className="method-copy">
          <h2 id="method-title" data-ds-line>{studio.method.title}<StudioHeadingMark /></h2>
          <p className="section-intro">{studio.method.description}</p>
          <ol className="method-steps">
            {studio.method.steps.map((step, index) => (
              <li key={step.title} data-ds-entry data-ds-stagger={index}><div data-ds-entry-content className="ds-step-content">
                <span className="step-number" aria-hidden="true">
                  {step.number}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div></li>
            ))}
          </ol>
        </div>
      </section>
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
