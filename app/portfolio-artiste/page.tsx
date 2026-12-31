import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import content from "@/app/config/portfolio-content.json";
import { studio } from "@/app/config/studio";
import { PortfolioNavigation } from "@/components/sections/portfolio-navigation";
import { PortfolioOfferLink } from "@/components/contact/portfolio-offer-link";
import { ContactFormSection } from "@/components/forms/contact-form-section";
import { DevicePreview } from "@/components/sections/device-preview";
import { offers } from "@/lib/parcours.mjs";
import { Footer } from "@/components/layout/footer";
import "./portfolio.css";

const canonical = "/portfolio-artiste";
const title = `${content.seo.title} | ${studio.brand.name}`;
export const metadata: Metadata = {
  title,
  description: content.seo.description,
  alternates: { canonical },
  openGraph: {
    siteName: studio.brand.name,
    title,
    description: content.seo.description,
    type: "website",
    locale: "fr_FR",
    url: canonical, images: [{ url: "/studio/demo/desktop.webp", width: 1088, height: 680, alt: content.hero.caption }],
  },
};

const asset = (name: string) => `/studio/portfolio-artiste/${name}.webp`;
const packages = content.pricing.offers.map(offer => ({
  ...offer, ...offers[offer.id as "presentation" | "portfolio"]
}));
const demoUrl = studio.portfolio.url;

export default function PortfolioArtistePage() {
  return <div className="portfolio-page">
    <a className="skip-link" href="#portfolio">Aller au contenu</a>
    <PortfolioNavigation />
    <main>
      <section id="portfolio" className="pf-container pf-hero" tabIndex={-1} aria-labelledby="pf-title">
        <div className="pf-hero-copy">
          <p className="pf-eyebrow">{content.hero.eyebrow}</p>
          <h1 id="pf-title">Votre talent mérite <span>{content.hero.accentText}</span></h1>
          <p className="pf-lead">{content.hero.description}</p>
          <p className="pf-prices-intro">Présentation {offers.presentation.amount} € · Portfolio dès {offers.portfolio.amount} €</p>
          <div className="pf-actions">
            <a className="ds-action" href={demoUrl} target="_blank" rel="noreferrer">{content.hero.primaryCta} <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (nouvel onglet)</span></a>
            <a className="ds-action ds-action--secondary" href="#tarifs">{content.hero.secondaryCta}</a>
          </div>
          <p className="pf-audience">Paiement unique pour la création. Hébergement et nom de domaine en supplément.</p>
        </div>
        <figure className="pf-hero-visual">
          <DevicePreview />
          <figcaption>{content.hero.caption}</figcaption>
        </figure>
      </section>
      <section className="pf-container pf-section pf-benefits" aria-labelledby="pf-benefits-title">
        <h2 id="pf-benefits-title">{content.benefitsTitle}</h2>
        <div className="pf-benefit-grid">{content.benefits.map(benefit => <div className="pf-benefit" key={benefit.asset}>
          <Image src={asset(benefit.asset)} alt="" width={384} height={384} sizes="160px" />
          <div><h3>{benefit.title}</h3><p>{benefit.description}</p></div>
        </div>)}</div>
      </section>
      <section className="pf-container pf-section pf-demo" aria-labelledby="pf-demo-title">
        <figure>
          <a className="pf-demo-visual" href={demoUrl} target="_blank" rel="noreferrer" aria-label={content.demo.accessibleLinkName}>
            <Image src={studio.portfolio.image} alt="Accueil du prototype de portfolio danse." width={1440} height={900}
              sizes="(max-width: 899px) calc(100vw - 40px), (max-width: 1299px) 50vw, 660px" />
            <span className="pf-demo-label">{content.demo.cta} <ArrowUpRight aria-hidden="true" /></span>
          </a>
          <figcaption>{content.hero.caption}</figcaption>
        </figure>
        <div className="pf-demo-copy">
          <p className="pf-eyebrow">{content.demo.eyebrow}</p>
          <h2 id="pf-demo-title">{content.demo.title}</h2>
          <p className="pf-lead">{content.demo.description}</p>
          <p className="pf-scope">La démo montre plusieurs vidéos et des animations. La formule Présentation à {offers.presentation.amount} € inclut une vidéo. Le détail des galeries et animations de votre portfolio est précisé dans le devis.</p>
          <div className="pf-actions"><a className="ds-action" href={demoUrl} target="_blank" rel="noreferrer">{content.demo.cta} <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (nouvel onglet)</span></a>
          <a className="ds-action ds-action--secondary" href="#tarifs">{content.hero.secondaryCta}</a></div>
        </div>
      </section>
      <section id="votre-site" className="pf-container pf-section pf-method" tabIndex={-1} aria-labelledby="pf-method-title">
        <h2 id="pf-method-title">{content.method.title}</h2>
        <ol className="pf-steps">{content.method.steps.map(step => <li key={step.number}>
          <span className="pf-step-number" aria-hidden="true">{step.number}</span>
          <div><h3>{step.title}</h3><p>{step.description}</p></div>
        </li>)}</ol>
      </section>
      <section id="tarifs" className="pf-container pf-section pf-pricing" tabIndex={-1} aria-labelledby="pf-pricing-title">
        <h2 id="pf-pricing-title">{content.pricing.title}</h2>
        <p className="pf-lead">{content.pricing.description}</p>
        <div className="pf-price-grid">{packages.map(offer => <article className="pf-price-card" key={offer.id} aria-labelledby={`offer-${offer.id}`}>
          <Image className="pf-price-image" src={asset(offer.asset)} alt="" width={768} height={576} sizes="(max-width: 599px) calc(100vw - 88px), 320px" />
          <h3 id={`offer-${offer.id}`}>{offer.title}</h3>
          <p className="pf-offer-subtitle">{offer.subtitle}</p>
          <p className="pf-price">{offer.startingAt && <span className="pf-price-prefix">À partir de </span>}<strong>{offer.amount} €</strong></p>
          <p className="pf-payment">{offer.payment}</p>
          <ul>{offer.features.map(feature => <li key={feature}><Check aria-hidden="true" />{feature}</li>)}</ul>
          <PortfolioOfferLink offer={offer.id}>{offer.cta}</PortfolioOfferLink>
        </article>)}</div>
        <div className="pf-pricing-notes">{content.pricing.notes.map(note => <p key={note}>{note}</p>)}</div>
      </section>
      <section className="pf-container pf-section studio-faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Vos questions sur le portfolio</h2>
        {content.faq.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}
      </section>
      <section id="contact-portfolio" className="pf-container pf-section pf-contact" tabIndex={-1} aria-label="Contact portfolio">
        <ContactFormSection context="portfolio" title={content.contact.title} description={content.contact.description} buttonClassName="pf-button" />
      </section>
    </main>
    <Footer contactHref="#contact-portfolio" />
  </div>;
}
