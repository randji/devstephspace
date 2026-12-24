"use client";
import { Baby, Brush, CarFront, GraduationCap, Package, Wrench } from "lucide-react";
import Image from "next/image";
import { useState, type CSSProperties } from "react";

const stages = [
  "Le client fait sa demande",
  "Les prestataires sont informés",
  "La réservation est confirmée",
  "Vous gardez le contrôle",
];
const jobs = [
  {
    id: "transport",
    Icon: CarFront,
    label: "Transport",
    tone: "#2371bb",
    pale: "#e7f3ff",
    request: "« Un van pour six, demain à 7 h, de Paris à Roissy. »",
    form: "Le formulaire demande le trajet, l’horaire, le nombre de passagers et le type de véhicule.",
    steps: [
      "Il précise son trajet et choisit une heure de départ ou d’arrivée.",
      "Les chauffeurs équipés d’un van reçoivent la demande.",
      "Le premier chauffeur qui accepte obtient la course et peut échanger avec le passager.",
      "Vous suivez la course et pouvez relancer la recherche si le chauffeur se désiste.",
    ],
  },
  {
    id: "garde",
    Icon: Baby,
    label: "Garde d’enfants",
    tone: "#b45142",
    pale: "#ffebe5",
    request: "« Une nounou pour deux enfants, vendredi de 18 h à 21 h. »",
    form: "Le formulaire précise le quartier, les horaires, le nombre d’enfants et leur âge.",
    steps: [
      "Un parent indique les horaires de garde et les besoins des enfants.",
      "Les nounous du réseau disponibles sur ce créneau sont prévenues.",
      "Une nounou accepte. Le parent reçoit la confirmation et peut lui transmettre ses consignes.",
      "Vous validez les profils et suivez les gardes à venir.",
    ],
  },
  {
    id: "menage",
    Icon: Brush,
    label: "Ménage",
    tone: "#21796e",
    pale: "#dff5f1",
    request: "« Deux heures de ménage chez moi mercredi matin. »",
    form: "Le formulaire précise la surface, les tâches, la durée et le matériel disponible.",
    steps: [
      "Le client choisit son créneau et indique les pièces à nettoyer.",
      "Les intervenants du secteur reçoivent le détail de la prestation.",
      "Un intervenant accepte. Le client lui précise où trouver le matériel.",
      "Vous suivez les interventions et pouvez réattribuer un créneau annulé.",
    ],
  },
  {
    id: "depannage",
    Icon: Wrench,
    label: "Dépannage",
    tone: "#945209",
    pale: "#fff1d9",
    request: "« Mon évier fuit. Qui peut passer cet après-midi ? »",
    form: "Le formulaire identifie le problème, le secteur et le degré d’urgence.",
    steps: [
      "Le client décrit la fuite et donne ses disponibilités.",
      "Les plombiers de votre réseau qui couvrent ce secteur sont alertés.",
      "Un plombier accepte et convient d’une heure de passage avec le client.",
      "Vous suivez les demandes en attente et les interventions attribuées.",
    ],
  },
  {
    id: "livraison",
    Icon: Package,
    label: "Livraison",
    tone: "#7856a3",
    pale: "#f1eafb",
    request: "« Trois cartons à livrer avant 15 h à Montreuil. »",
    form: "Le formulaire précise le volume, les deux adresses et l’horaire de livraison.",
    steps: [
      "L’expéditeur indique le nombre de colis et l’heure de retrait.",
      "Les livreurs disposant d’un véhicule adapté reçoivent la demande.",
      "Un livreur accepte et échange avec l’expéditeur pour organiser le retrait.",
      "Vous consultez les livraisons attribuées et celles qui restent à prendre.",
    ],
  },
  {
    id: "cours",
    Icon: GraduationCap,
    label: "Cours particuliers",
    tone: "#316882",
    pale: "#e4f2f8",
    request: "« Un cours de maths de niveau 4ᵉ le samedi matin. »",
    form: "Le formulaire propose la matière, le niveau, la durée et le choix entre domicile et visio.",
    steps: [
      "La famille précise la notion à retravailler et le créneau souhaité.",
      "Les professeurs de maths du niveau demandé sont prévenus.",
      "Un professeur accepte. La famille échange avec lui pour préparer la séance.",
      "Vous gérez les inscriptions des professeurs et suivez les séances réservées.",
    ],
  },
];

export function Metiers() {
  const [job, setJob] = useState(jobs[0]);
  return (
    <>
      <div className="sectors" role="group" aria-label="Exemples par métier">
        {jobs.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={job === item}
            style={{ "--tone": item.tone } as CSSProperties}
            onClick={() => setJob(item)}
          >
            <Image
              src={"/ds-relation/metiers/" + item.id + "-photo.webp"}
              width={300}
              height={220}
              unoptimized
              alt=""
            />
            <span>
              <item.Icon aria-hidden="true" size={22} />
              {item.label}
            </span>
          </button>
        ))}
      </div>
      <div
        className="flow"
        aria-live="polite"
        aria-atomic="true"
        style={{ "--wash": job.pale, "--mark": job.tone } as CSSProperties}
      >
        <div className="example">
          <Image
            className="scene"
            src={job.id === "transport" ? "/ds-relation/roissy.webp" : "/ds-relation/metiers/" + job.id + "-photo.webp"}
            alt=""
            width={455}
            height={375}
            unoptimized
          />
          <div>
            <p className="label">
              <job.Icon aria-hidden="true" size={22} />
              {job.label}
            </p>
            <h3>{job.request}</h3>
          </div>
          <p>{job.form}</p>
        </div>
        <div className="process">
          <h3>Comment ça fonctionne ?</h3>
          <ol>
            {stages.map((title, i) => (
              <li key={title}>
                <b>{title}</b>
                <p>{job.steps[i]}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}
