// Référence avant finitions : 900 ms de mouvement, 6000 ms hors transition.
// Accélération du lot 02 appliquée une seule fois : × .75 et × .80.
export const SERVICE_TRANSITION_MS = 675;
export const SERVICE_REST_MS = 4800;

// Positions dans la fenêtre, indépendantes du pourcentage visible des éléments.
// Les deux variantes partagent exactement la même mise en page Référence.
export const STUDIO_RHYTHMS = {
  initial: { entryPosition: .90, entryDelay: 0, entryDuration: 600, entryEasing: "cubic-bezier(.2,.8,.29,1)", linePosition: .55, lineDelay: 0, lineDuration: 780 },
  ajuste: { entryPosition: .82, entryDelay: 100, entryDuration: 720, entryEasing: "cubic-bezier(.25,.62,.32,1)", linePosition: .50, lineDelay: 100, lineDuration: 900 },
} as const;
export const STUDIO_ENTRY_OFFSET = 14;
export const STUDIO_ENTRY_STAGGER = 90;
export const STUDIO_LINE_EASING = "cubic-bezier(.27,.58,.17,1)";
