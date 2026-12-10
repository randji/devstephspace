import Image from "next/image";
import Link from "next/link";
import { studio } from "@/app/config/studio";
import { ContactForm } from "@/components/forms/contact-form";
import { ContactLink } from "@/components/contact/contact-link";
import { ServicesCarousel } from "@/components/sections/services-carousel";

const audienceOrder = ["artiste", "independant", "association"];
const audienceDescriptions: Record<string, string> = {
  artiste: "Présentez vos créations et votre univers.",
  independant: "Valorisez votre activité et votre savoir-faire.",
  association: "Faites connaître vos actions et rassemblez.",
};
const audiencePositions: Record<string, string> = {
  artiste: "50% 12%",
  independant: "50% 12%",
  association: "50% 20%",
};

export function StudioPage() {
  return (
    <div data-studio>
      <section className="ds-container ds-section audiences" id="publics" tabIndex={-1} aria-labelledby="audiences-title">
        <h2 id="audiences-title" className="audience-heading">Votre univers. Vos projets.</h2>
        <div className="audience-grid">
          {[...studio.audiences].sort((a, b) => audienceOrder.indexOf(a.id) - audienceOrder.indexOf(b.id)).map((audience) => (
            <article className="audience-card" key={audience.id}>
              <Image src={audience.image} alt="" width={1122} height={1402} sizes="(max-width: 767px) 42vw, 220px"
                style={{ objectPosition: audiencePositions[audience.id] }} />
              <div className="audience-copy"><h3>{audience.title}</h3><p>{audienceDescriptions[audience.id]}</p></div>
            </article>
          ))}
        </div>
      </section>
      <section className="ds-container ds-section services-section" id="studio" tabIndex={-1} aria-labelledby="services-title">
        <p className="eyebrow">{studio.services.eyebrow}</p>
        <h2 id="services-title" className="services-title">{studio.services.title}</h2>
        <p className="section-intro">{studio.services.description}</p>
        <ServicesCarousel />
      </section>
      <section className="ds-container ds-section projects-section" id="projets" tabIndex={-1} aria-labelledby="projects-title">
        <h2 id="projects-title">{studio.projects.title}</h2>
        <div className="project-grid">
          <article className="project-card">
            <figure className="project-visual portfolio-visual">
              <Image src={studio.portfolio.image} alt="Capture réelle du prototype Portfolio artiste" width={1440} height={900}
                sizes="(max-width: 767px) 84vw, 680px" />
              <figcaption>Prototype — capture réelle</figcaption>
            </figure>
            <h3>{studio.projects.items[0].title}</h3><p>{studio.projects.items[0].description}</p>
            <a className="text-link" href={studio.portfolio.url} target="_blank" rel="noreferrer">Voir le prototype<span className="sr-only"> (nouvel onglet)</span></a>
            <p><Link className="text-link" href="/portfolio-artiste">Découvrir les formules Portfolio artiste</Link></p>
          </article>
          <article className="project-card">
            <figure className="project-visual">
              <Image src={studio.projects.items[1].fallbackImage} alt="Concept illustratif d’une application de demande de trajet" width={1448} height={1086}
                sizes="(max-width: 767px) 84vw, 680px" />
              <figcaption>{studio.projects.items[1].fallbackCaption}</figcaption>
            </figure>
            <h3>{studio.projects.items[1].title}</h3><p>{studio.projects.items[1].description}</p>
            <ContactLink need="Projet Taxi entre nous" className="text-link">Échanger sur ce projet</ContactLink>
          </article>
          <article className="project-card">
            <figure className="project-visual conception-visual">
              <div className="conception-board" role="img" aria-label="Planche de conception composée des icônes de site, d’application et de solutions du studio">
                {studio.services.items.map((service) => <Image key={service.id} src={service.iconVariant320} width={320} height={320} alt="" sizes="(max-width: 767px) 31vw, 230px" />)}
              </div>
              <figcaption>Exploration visuelle du studio</figcaption>
            </figure>
            <h3>Illustration / conception</h3><p>Des idées mises en images pour donner forme à votre projet.</p>
            <ContactLink need="Illustration / conception" className="text-link">Parlons de votre projet</ContactLink>
          </article>
        </div>
      </section>
      <section className="ds-container ds-section method-grid" aria-labelledby="method-title">
        <figure className="method-image">
          <Image src={studio.method.image} alt="Illustration de mains dessinant la structure d’un site dans un carnet" width={1448} height={1086}
            sizes="(max-width: 767px) calc(100vw - 48px), 330px" />
          <figcaption>Illustration de conception</figcaption>
        </figure>
        <div className="method-copy">
          <h2 id="method-title">{studio.method.title}</h2><p className="section-intro">{studio.method.description}</p>
          <ol className="method-steps">{studio.method.steps.map((step) => (
            <li key={step.number}><span className="step-number" aria-hidden="true">{step.number}</span>
              <div><h3>{step.title}</h3><p>{step.description}</p></div>
            </li>
          ))}</ol>
        </div>
      </section>
      <section className="ds-container ds-section contact-section" id="contact" aria-labelledby="contact-title">
        <div className="ds-contact-panel">
          <div><h2 id="contact-title">{studio.contact.title}</h2><p>{studio.contact.description}</p></div>
          <a className="ds-button" href="#contact-form">{studio.contact.ctaLabel}</a>
        </div>
        <ContactForm />
      </section>
    </div>
  );
}
