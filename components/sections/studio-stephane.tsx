"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { BRAND } from "@/lib/parcours.mjs";
import { mountParcours } from "./studio-parcours.js";
import "./studio-stephane.css";

const chapters = [
  {
    id: "danse",
    photo: "dance",
    label: "Danse",
    title: "Un regard d’artiste.",
    text: "J’ai été danseur professionnel de hip-hop. Sur scène, j’ai appris qu’un arrêt peut avoir autant de force qu’un mouvement. Quand je crée un portfolio, je retrouve ce rythme en choisissant quand animer une image et quand la laisser respirer.",
  },
  {
    id: "bois",
    photo: "wood",
    label: "Menuiserie",
    title: "La rigueur d’un artisan.",
    text: "En plus de quinze ans de menuiserie et d’agencement, j’ai appris à penser chaque détail en fonction de son usage. Pour votre application, je pars de vos gestes quotidiens pour vous épargner des clics et des saisies inutiles.",
  },
  {
    id: "code",
    photo: "code",
    label: "Développement",
    title: "Le savoir-faire d’un développeur.",
    text: "Le numérique m’a toujours attiré. J’ai dessiné des plans sur AutoCAD, travaillé l’image sur Photoshop, puis appris à coder. Aujourd’hui, je vous accompagne du premier croquis à la mise en ligne de votre site ou de votre application.",
  },
];

export default function StudioStephane() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = root.current;
    if (node) return mountParcours(node);
  }, []);

  return (
    <section ref={root} className="ds-bio" id="stephane" tabIndex={-1} aria-labelledby="ds-bio-title">
      <header>
        <h2 id="ds-bio-title">
          Derrière {BRAND},{" "}
          <span>
            il y a{" "}
            <em>
              Stéphane
              <svg aria-hidden="true" viewBox="0 0 220 18" fill="none">
                <path
                  pathLength="1"
                  d="M4 13 Q83 -1 214 6 Q158 5 100 15"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
              </svg>
            </em>
          </span>
        </h2>
        <p>
          J’ai été danseur professionnel de hip-hop, puis menuisier agenceur.
          Aujourd’hui, je crée des sites et des applications.
        </p>
      </header>
      <section className="journey" aria-label="Mon parcours">
        <div className="stage" data-mode="rest">
          <button
            className="seal"
            id="ds-bio-toggle"
            type="button"
            aria-label="Découvrir mon parcours"
            aria-expanded="false"
            aria-controls="ds-bio-chapters"
          >
            <Image src="/logoDSteph.png" width={337} height={353} alt="" draggable={false} unoptimized />
          </button>
          <label className="journey-hint" htmlFor="ds-bio-toggle">Découvrir mon parcours</label>
          <div className="seal veil" aria-hidden="true">
            <Image src="/logoDSteph.png" width={337} height={353} alt="" draggable={false} unoptimized />
          </div>
          <div id="ds-bio-chapters" inert={true}>
            {chapters.map(({ id, photo, label, title, text }) => (
              <article key={id} className={`card ${photo}`} aria-labelledby={`ds-bio-titre-${id}`}>
                <div className="tile">
                  <div className="shade" aria-hidden="true" />
                  <button
                    type="button"
                    className="photo"
                    aria-controls={`ds-bio-${id}`}
                    aria-expanded="false"
                  >
                    <b aria-hidden="true" />
                    <span>{label}</span>
                    <i aria-hidden="true" />
                  </button>
                  <div className="story" id={`ds-bio-${id}`} aria-hidden="true">
                    <div>
                      <h3 id={`ds-bio-titre-${id}`}>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
        <noscript>
          {chapters.map(({ id, title, text }) => (
            <article className="ds-bio__chapter" key={id}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </noscript>
      </section>
      <footer>
        <p>
          De la scène à l’atelier, de l’atelier au numérique,
          <br /> un même fil conducteur m’anime depuis toujours.
        </p>
        <p className="motto">Donner vie aux idées.</p>
        <p className="byline">Stéphane, fondateur de {BRAND}</p>
      </footer>
    </section>
  );
}
