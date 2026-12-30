"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { X } from "lucide-react";
import { StudioHeadingMark } from "./studio-heading-mark";
import "./loiziir-project.css";

const screens = [
  {
    label: "Accueil",
    src: "/studio/loiziir/accueil.webp",
    alt: "Recherche par catégorie et suggestion de visite à l’Aquarium de Paris.",
  },
  {
    label: "Fiche activité",
    src: "/studio/loiziir/fiche.webp",
    alt: "Programme, âge conseillé, lieu et horaires d’un atelier de poterie à Paris.",
  },
];

type Project = { id: string; title: string; question?: string; description: string };

export function LoiziirProject({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const screen = screens[index];

  function openPreview(selected: number) {
    setIndex(selected);
    dialog.current?.showModal();
  }

  return (
    <article id={project.id} className="project-card">
      <figure className="project-visual">
        <div className="loiziir-phones">
          {screens.map((item, i) => (
            <button key={item.src} type="button" aria-haspopup="dialog"
              aria-label={`Agrandir l’écran Loiziir – ${item.label}`} onClick={() => openPreview(i)}>
              <Image src={item.src} width={780} height={1688} alt={item.alt}
                sizes="(max-width: 700px) 36vw, 250px" />
            </button>
          ))}
        </div>
        <figcaption>Prototype mobile de Loiziir · Exemples de sorties</figcaption>
      </figure>
      <div className="project-copy">
        <h3 data-ds-line>{project.title}<StudioHeadingMark /></h3>
        <p>{project.question}</p>
        <p>{project.description}</p>
        <div className="project-actions">
          <button type="button" className="project-button" aria-haspopup="dialog" onClick={() => openPreview(0)}>
            Voir les écrans de Loiziir
          </button>
        </div>
      </div>
      <dialog className="loiziir-gallery" ref={dialog} aria-label="Prototype mobile de Loiziir"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <div className="loiziir-controls">
          {screens.map((item, i) => (
            <button type="button" key={item.src} aria-pressed={i === index} onClick={() => setIndex(i)}>
              {item.label}
            </button>
          ))}
          <button type="button" aria-label="Fermer l’aperçu" onClick={() => dialog.current?.close()}>
            <X aria-hidden="true" size={22} />
          </button>
        </div>
        <Image src={screen.src} alt={screen.alt} width={780} height={1688} unoptimized />
      </dialog>
    </article>
  );
}
