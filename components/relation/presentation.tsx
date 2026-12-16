import Image from "next/image";

export const monthly = 149;
export const setup = 990;

export function StartingPrice() {
  return (
    <>
      À partir de <strong>{monthly} € / mois</strong> <span>+ {setup} € de mise en service</span>
    </>
  );
}

export function RelationImage({ hero = false }: { hero?: boolean }) {
  return (
    <Image
      className={hero ? "heroimg" : "relation-image"}
      src="/ds-relation/relation.webp"
      width={1402}
      height={1122}
      priority={hero}
      sizes="(max-width: 760px) 90vw, (max-width: 1400px) 48vw, 640px"
      alt="Une cliente et un prestataire échangent sur mobile pour un trajet, une garde ou une prestation de ménage."
    />
  );
}
