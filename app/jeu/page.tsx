import type { Metadata } from "next";
import { DodgeGame } from "@/components/game/DodgeGame";
import { Note, Ouverture, Section, Vitrine } from "@/components/ds";

export const metadata: Metadata = {
  title: "Jeux gratuits dans le navigateur",
  description:
    "Deux jeux à essayer dans le navigateur, sans rien installer : Alien Dévoreur, un jeu 3D, et Bes Dodge, un petit jeu d'esquive.",
  alternates: { canonical: "/jeu" },
};

/** Présente les jeux sans en lancer aucun : Alien Dévoreur a sa page, Bes Dodge attend un clic. */
export default function JeuPage() {
  return (
    <>
      <Ouverture
        offre="jeux"
        titre="Deux jeux à essayer dans le navigateur"
        chapo="Une aventure en 3D et un petit jeu d'esquive. Rien à installer, rien à payer."
        action={{ href: "/jeu/alien-devoreur", label: "Découvrir Alien Dévoreur" }}
        action2={{ href: "#bes-dodge", label: "Jouer à Bes Dodge" }}
      />
      <Vitrine
        titre="Alien Dévoreur"
        texte="Votre vaisseau s'est écrasé. Dévorez les monstres de la planète, changez de forme et affrontez sept boss."
        image="/images/alien-menu.jpg"
        alt="Écran d'accueil d'Alien Dévoreur : un alien vert ailé dans une jungle lumineuse."
        action={{ href: "/jeu/alien-devoreur", label: "Voir le jeu" }}
      />
      <Section id="bes-dodge" titre="Bes Dodge" texte="Esquivez ce qui tombe, le plus longtemps possible. Flèches gauche et droite au clavier, ou le doigt sur téléphone.">
        <div className="max-w-md">
          <DodgeGame />
        </div>
        <Note>Votre meilleur score et votre top 5 restent sur cet appareil.</Note>
      </Section>
    </>
  );
}
