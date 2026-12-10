import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import content from "@/app/config/portfolio-content.json";
import { studio } from "@/app/config/studio";
import { PortfolioNavigation } from "@/components/sections/portfolio-navigation";
import { PortfolioOfferLink } from "@/components/contact/portfolio-offer-link";
import { ContactForm } from "@/components/forms/contact-form";
import { Footer } from "@/components/layout/footer";
import "./portfolio.css";

// Pas de domaine de production imposé : activer la canonical avec le domaine confirmé.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const canonical = siteUrl ? new URL("/portfolio-artiste", siteUrl).toString() : undefined;
export const metadata: Metadata = {
  title: content.seo.title,
  description: content.seo.description,
  ...(canonical ? { alternates: { canonical } } : {}),
  openGraph: {
    title: content.seo.title,
    description: content.seo.description,
    type: "website",
    locale: "fr_FR",
    ...(canonical ? { url: canonical, images: [{ url: new URL("/studio/portfolio-artiste/hero-devices.webp", siteUrl).toString(), width: 1200, height: 800, alt: content.hero.caption }] } : {}),
  },
};

const asset = (name: string) => `/studio/portfolio-artiste/${name}.webp`;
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
          <div className="pf-actions">
            <a className="pf-button" href="#contact-portfolio">{content.hero.primaryCta}<ArrowUpRight aria-hidden="true" /></a>
            <a className="pf-button pf-button--secondary" href={demoUrl}>{content.hero.secondaryCta}<ArrowUpRight aria-hidden="true" /></a>
          </div>
          <p className="pf-audience">{content.hero.audience}</p>
        </div>
        <figure className="pf-hero-visual">
          <Image src={asset(content.hero.asset)} alt="Aperçu illustratif d’un portfolio de danse sur ordinateur et téléphone."
            width={1200} height={800} sizes="(max-width: 899px) calc(100vw - 40px), (max-width: 1299px) 50vw, 660px" priority />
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
          <a className="pf-demo-visual" href={demoUrl} aria-label={content.demo.accessibleLinkName}>
            <Image src={asset(content.demo.asset)} alt="Danseur contemporain sur une scène sombre." width={1280} height={720}
              sizes="(max-width: 899px) calc(100vw - 40px), (max-width: 1299px) 50vw, 660px" />
            <span className="pf-demo-label">Découvrir la démo <ArrowUpRight aria-hidden="true" /></span>
          </a>
          <figcaption>{content.hero.caption}</figcaption>
        </figure>
        <div className="pf-demo-copy">
          <p className="pf-eyebrow">{content.demo.eyebrow}</p>
          <h2 id="pf-demo-title">{content.demo.title}</h2>
          <p className="pf-lead">{content.demo.description}</p>
          <a className="pf-button" href={demoUrl}>{content.demo.cta}<ArrowUpRight aria-hidden="true" /></a>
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
        <div className="pf-price-grid">{content.pricing.offers.map(offer => <article className="pf-price-card" key={offer.id} aria-labelledby={`offer-${offer.id}`}>
          <Image className="pf-price-image" src={asset(offer.asset)} alt="" width={768} height={576} sizes="(max-width: 599px) calc(100vw - 88px), 320px" />
          <h3 id={`offer-${offer.id}`}>{offer.title}</h3>
          <p className="pf-offer-subtitle">{offer.subtitle}</p>
          <p className="pf-price">{offer.startingAt && <span className="pf-price-prefix">{offer.pricePrefix} </span>}<strong>{offer.displayPrice}</strong></p>
          <p className="pf-payment">{offer.payment}</p>
          <ul>{offer.features.map(feature => <li key={feature}><Check aria-hidden="true" />{feature}</li>)}</ul>
          <PortfolioOfferLink offer={offer.id}>{offer.cta}<ArrowUpRight aria-hidden="true" /></PortfolioOfferLink>
        </article>)}</div>
        <div className="pf-pricing-notes">{content.pricing.notes.map(note => <p key={note}>{note}</p>)}</div>
      </section>
      <section id="contact-portfolio" className="pf-container pf-section pf-contact" tabIndex={-1} aria-labelledby="pf-contact-title">
        <h2 id="pf-contact-title">{content.contact.title}</h2>
        <p className="pf-lead">{content.contact.description}</p>
        <div className="pf-actions"><a className="pf-button" href="#contact-form">{content.contact.cta}<ArrowUpRight aria-hidden="true" /></a>
          <p className="pf-reassurance">{content.contact.reassurance}</p></div>
        <ContactForm offerOptions={content.contact.offerOptions} buttonClassName="pf-button" />
      </section>
    </main>
    <Footer contactHref="#contact-portfolio" />
  </div>;
}
