import Image from "next/image";
import { studio } from "@/app/config/studio";
import { ContactForm } from "@/components/forms/contact-form";
import { ContactLink } from "@/components/contact/contact-link";

export function StudioPage() {
  return (
    <div data-studio>
      <section className="ds-container ds-section audiences" aria-labelledby="audiences-title">
        <h2 id="audiences-title" className="audience-heading">Votre univers. Vos projets.</h2>
        <div className="audience-grid">
          {studio.audiences.map((audience) => (
            <article className="audience-card" key={audience.id}>
              <Image src={audience.image} alt="" width={1122} height={1402} sizes="(max-width: 899px) calc(100vw - 40px), (max-width: 1240px) 32vw, 384px"
                style={{ objectPosition: audience.imagePosition }} />
              <div className="audience-copy"><h3>{audience.title}</h3><p>{audience.description}</p></div>
            </article>
          ))}
        </div>
      </section>
      <section className="ds-container ds-section" id="studio" aria-labelledby="services-title">
        <p className="eyebrow">{studio.services.eyebrow}</p>
        <h2 id="services-title" className="services-title">{studio.services.title}</h2>
        <p className="section-intro">{studio.services.description}</p>
        <div className="ds-service-grid">
          {studio.services.items.map((service) => (
            <article key={service.id} className={`ds-service-card ds-service-card--${service.id}`}>
              <div className="ds-service-visual" aria-hidden="true">
                <Image className="ds-service-waves" src="/studio/services-bvo-v3/waves.svg" width={440} height={280} alt="" unoptimized />
                <picture className="ds-service-icon">
                  <source srcSet={`${service.iconVariant320} 320w, ${service.iconVariant640} 640w`} sizes="(max-width: 374px) 230px, 275px" type="image/webp" />
                  <Image src={service.icon} width={640} height={640} alt="" unoptimized />
                </picture>
              </div>
              <div className="ds-service-body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ContactLink need={service.contactNeed} className="ds-service-cta">
                  <span className="ds-service-cta-label">Parlons-en<span className="sr-only"> : {service.contactNeed}</span></span>
                  <span className="ds-service-cta-arrow" aria-hidden="true">
                    <Image src="/studio/services-bvo-v3/button-triangle.svg" width={13} height={16} alt="" unoptimized />
                  </span>
                </ContactLink>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="ds-container ds-section" id="projets" aria-labelledby="projects-title">
        <h2 id="projects-title">{studio.projects.title}</h2>
        <div className="project-grid">
          <article className="project-card">
            <figure className="project-visual portfolio-visual">
              <Image src={studio.portfolio.image} alt="Capture réelle du prototype Portfolio artiste" width={1440} height={900}
                sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1240px) 48vw, 588px" />
              <figcaption>Prototype — capture réelle</figcaption>
            </figure>
            <h3>{studio.projects.items[0].title}</h3><p>{studio.projects.items[0].description}</p>
            <a className="text-link" href={studio.portfolio.url} target="_blank" rel="noreferrer">Voir le prototype<span className="sr-only"> (nouvel onglet)</span></a>
          </article>
          <article className="project-card">
            <figure className="project-visual">
              <Image src={studio.projects.items[1].fallbackImage} alt="Concept illustratif d’une application de demande de trajet" width={1448} height={1086}
                sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1240px) 48vw, 588px" />
              <figcaption>{studio.projects.items[1].fallbackCaption}</figcaption>
            </figure>
            <h3>{studio.projects.items[1].title}</h3><p>{studio.projects.items[1].description}</p>
            <ContactLink need="Projet Taxi entre nous" className="text-link">Échanger sur ce projet</ContactLink>
          </article>
        </div>
      </section>
      <section className="ds-container ds-section method-grid" aria-labelledby="method-title">
        <figure className="method-image">
          <Image src={studio.method.image} alt="Illustration de mains dessinant la structure d’un site dans un carnet" width={1448} height={1086}
            sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1240px) 46vw, 550px" />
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
