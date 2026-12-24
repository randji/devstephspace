"use client";

import { ArrowRight, CalendarDays, CarFront, ChevronDown, Flag, MapPin, X } from "lucide-react";
import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import "./amber.css";
import "./taxi-demo.css";

const cars = [
  { id: "van", label: "Van", height: 450 },
  { id: "berline", label: "Berline", height: 410 },
  { id: "electrique", label: "Électrique", height: 409 },
];
type Car = (typeof cars)[number];
type Trip = { from: string; to: string; when: string; car: Car };
type Step = "edit" | "review" | "search" | "accepted" | "chat";
const titles = {
  edit: "Nouvelle demande",
  review: "Votre trajet",
  search: "Recherche en cours.",
  accepted: "Votre demande a été prise en charge.",
  chat: "Samir · Votre chauffeur",
};
const fields = [
  { key: "from", Icon: MapPin, label: "Départ", options: ["Gare du Nord", "Place de la République", "Bastille"] },
  { key: "to", Icon: Flag, label: "Arrivée", options: ["Aéroport de Roissy", "Gare de Lyon", "Aéroport d’Orly"] },
  { key: "when", Icon: CalendarDays, label: "Heure de départ", options: ["Dès maintenant", "Demain à 7 h", "Demain à 18 h"] },
] as const;
const initialTrip = (car: Car): Trip => ({
  from: fields[0].options[0],
  to: fields[1].options[0],
  when: fields[2].options[1],
  car,
});
const DemoContext = createContext<{
  car: Car;
  select: (car: Car) => void;
  open: (trigger: HTMLButtonElement) => void;
} | null>(null);
function useDemo() {
  const context = useContext(DemoContext);
  if (!context) throw new Error("TaxiDemoProvider requis");
  return context;
}

export function TaxiDemoProvider({ children }: { children: ReactNode }) {
  const [car, select] = useState(cars[0]);
  const [trigger, open] = useState<HTMLButtonElement | null>(null);
  return (
    <DemoContext.Provider value={{ car, select, open }}>
      {children}
      {trigger && createPortal(<DemoDialog trigger={trigger} close={() => open(null)} />, document.body)}
    </DemoContext.Provider>
  );
}

export function DemoButton({ children = "Tester la démo" }: { children?: ReactNode }) {
  const { open } = useDemo();
  return (
    <button
      type="button"
      className="ds-amber"
      aria-haspopup="dialog"
      onClick={(event) => open(event.currentTarget)}
    >
      {children}
    </button>
  );
}

export function Showroom() {
  const { car, select } = useDemo();
  return (
    <div className="showroom">
      <div className="display">
        {cars.map((item) => (
          <Image
            key={item.id}
            width={800}
            height={item.height}
            unoptimized
            src={"/ds-relation/" + item.id + ".webp"}
            alt={"Taxi Entre Nous — " + item.label}
            aria-hidden={item !== car}
          />
        ))}
      </div>
      <div role="group" aria-label="Véhicule à essayer" className="switch">
        {cars.map((item) => (
          <button type="button" key={item.id} aria-pressed={item === car} onClick={() => select(item)}>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function DemoDialog({ trigger, close }: { trigger: HTMLButtonElement; close: () => void }) {
  const { car, select } = useDemo();
  const [trip, setTrip] = useState(() => initialTrip(car));
  const [step, setStep] = useState<Step>("edit");
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    // Le clavier virtuel peut réduire la zone visible sans modifier la hauteur CSS.
    const viewport = window.visualViewport;
    function resize() {
      if (!viewport) return;
      modal.style.setProperty("--visible-height", viewport.height + "px");
      modal.style.top = viewport.offsetTop + "px";
      if (document.activeElement instanceof HTMLInputElement && modal.contains(document.activeElement))
        document.activeElement.scrollIntoView({ block: "nearest", behavior: "instant" });
    }
    resize();
    viewport?.addEventListener("resize", resize);
    viewport?.addEventListener("scroll", resize);
    return () => {
      viewport?.removeEventListener("resize", resize);
      viewport?.removeEventListener("scroll", resize);
      modal.close();
      if (trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [trigger]);

  useEffect(() => {
    screen.current!.scrollTop = 0;
    heading.current?.focus({ preventScroll: true });
    if (step !== "search") return;
    const timer = window.setTimeout(() => setStep("accepted"), 1550);
    return () => window.clearTimeout(timer);
  }, [step]);

  return (
    <dialog
      ref={dialog}
      className="taxi-demo"
      aria-labelledby="titreDemo"
      aria-describedby="simulation"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const r = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < r.left ||
          event.clientX > r.right ||
          event.clientY < r.top ||
          event.clientY > r.bottom
        )
          close();
      }}
    >
      <div className="bar">
        <b>Taxi Entre Nous · Démo</b>
        <button type="button" aria-label="Fermer la démonstration" onClick={close}>
          <X size={24} aria-hidden="true" />
        </button>
      </div>
      <div ref={screen} id="screen">
        {step === "edit" && (
          <Image
            className="taxi-art"
            src="/ds-relation/taxi-bleu.webp"
            alt=""
            unoptimized
            loading="eager"
            width={1536}
            height={855}
          />
        )}
        <h2 tabIndex={-1} ref={heading} id="titreDemo" aria-live="polite">
          {titles[step]}
        </h2>
        {step === "edit" && (
          <>
            <p className="intro-trip">Simulez une réservation en quelques secondes.</p>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                select(trip.car);
                setStep("review");
              }}
            >
              {fields.map(({ key, label, options, Icon }) => (
                <label key={key}>
                  {label}
                  <span className="trip-field">
                    <Icon size={20} aria-hidden="true" />
                    <select
                      name={key}
                      value={trip[key]}
                      onChange={(event) => setTrip({ ...trip, [key]: event.target.value })}
                    >
                      {options.map((value) => (
                        <option key={value}>{value}</option>
                      ))}
                    </select>
                    <ChevronDown size={18} aria-hidden="true" />
                  </span>
                </label>
              ))}
              <label>
                Véhicule
                <span className="trip-field">
                  <CarFront size={20} aria-hidden="true" />
                  <select
                    name="car"
                    value={trip.car.label}
                    onChange={(event) => setTrip({ ...trip, car: cars[event.target.selectedIndex] })}
                  >
                    {cars.map((item) => (
                      <option key={item.id}>{item.label}</option>
                    ))}
                  </select>
                  <ChevronDown size={18} aria-hidden="true" />
                </span>
              </label>
              <button className="trip-action">
                Voir le récapitulatif <ArrowRight size={20} aria-hidden="true" />
              </button>
            </form>
          </>
        )}
        {step === "search" && (
          <p>
            Les chauffeurs disponibles reçoivent la demande. La recherche de cinq minutes est accélérée pour
            cette démo.
          </p>
        )}
        {step === "accepted" && (
          <p>Samir a accepté votre course. Elle est désormais attribuée à un seul chauffeur.</p>
        )}
        {step !== "edit" && step !== "chat" && (
          <p className="recap">
            {trip.from} → {trip.to}
            <br />
            {trip.when} · {trip.car.label}
          </p>
        )}
        {step === "review" && (
          <>
            <button className="trip-action" onClick={() => setStep("search")}>
              Confirmer ma demande
            </button>
            <button className="trip-action secondary" onClick={() => setStep("edit")}>
              Modifier
            </button>
          </>
        )}
        {step === "accepted" && (
          <button className="trip-action" onClick={() => setStep("chat")}>
            Contacter le chauffeur
          </button>
        )}
        {step === "chat" && <Chat />}
        {(step === "accepted" || step === "chat") && (
          <button
            className="trip-action secondary"
            onClick={() => {
              setTrip(initialTrip(car));
              setStep("edit");
            }}
          >
            Recommencer
          </button>
        )}
      </div>
      <p className="safety" id="simulation">
        Simulation interactive, sans réservation réelle.
      </p>
    </dialog>
  );
}

function Chat() {
  const [messages, setMessages] = useState<string[]>([]);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const box = log.current!;
    box.scrollTop = box.scrollHeight;
  }, [messages]);
  return (
    <>
      <div ref={log} id="messages" role="log" aria-label="Messages de démonstration">
        <p>Bonjour, je vous retrouverai à l’adresse de départ. Avez-vous un repère à me donner ?</p>
        {messages.map((message, index) => (
          <div key={index}>
            <p className="mine">{message}</p>
            <p>Merci pour votre message. À bientôt !</p>
          </div>
        ))}
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const field = input.current!;
          const message = field.value.trim();
          if (!message) return;
          setMessages((previous) => [...previous, message]);
          field.value = "";
          field.focus();
        }}
      >
        <label>
          Votre message
          <input
            ref={input}
            maxLength={240}
            autoComplete="off"
            required
            enterKeyHint="send"
            defaultValue="Je vous attends devant l’entrée principale."
          />
        </label>
        <button className="trip-action">Envoyer</button>
      </form>
    </>
  );
}
