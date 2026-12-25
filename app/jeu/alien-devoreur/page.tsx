import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Appel, Capture, Duo, Ouverture, Questions, Section, Tableau, Vitrine } from "@/components/ds";
import { SITE, filAriane } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Alien Dévoreur, jeu 3D dans le navigateur",
  description:
    "Un petit alien qui dévore des monstres pour grandir. Sept formes, sept mondes, des boss. Gratuit, sans installation.",
  alternates: { canonical: "/jeu/alien-devoreur" },
};

const donnees = {
  "@context": "https://schema.org",
  "@type": "VideoGame",
  name: "Alien Dévoreur",
  url: `${SITE}/jeu/alien-devoreur`,
  description: metadata.description,
  image: `${SITE}/images/alien-menu.jpg`,
  inLanguage: "fr",
  gamePlatform: "Navigateur web",
  playMode: "https://schema.org/SinglePlayer",
  isAccessibleForFree: true,
};

export default function Page() {
  return (
    <>
      <JsonLd donnees={donnees} />
      <JsonLd donnees={filAriane([["Jeux", "/jeu"], ["Alien Dévoreur", "/jeu/alien-devoreur"]])} />
      <Ouverture
        offre="jeux"
        titre="Un petit alien qui dévore des monstres pour grandir"
        chapo="Alien Dévoreur est un jeu 3D qui se joue dans le navigateur, sur ordinateur ou sur téléphone. Gratuit, sans rien installer."
        action={{ href: "/jeu/alien-devoreur/jouer", label: "Jouer maintenant" }}
      />
      <Section titre="Une planète à dévorer">
        <Capture
          image="/images/alien-menu.jpg"
          alt="Écran d'accueil d'Alien Dévoreur : un alien vert aux ailes de papillon, coiffé d'un champignon, dans une jungle lumineuse sous un ciel violet."
          legende="L'écran d'accueil présente les formes de l'alien, chacune avec une tenue différente."
        />
      </Section>
      <Duo
        offre="jeux"
        titre="De la larve au dévoreur cosmique"
        texte="Votre alien commence tout petit. Il dévore des monstres, gagne des niveaux et finit par changer de forme."
        panneau="Ce qui vous attend"
        liste={[
          "Sept formes à atteindre",
          "Des armes qui frappent toutes seules",
          "Des casques, des armures et des ailes",
          "Des personnages à rencontrer",
        ]}
      />
      <Vitrine
        titre="Sept mondes, un boss dans chacun"
        texte="Jungle lumineuse, désert de cristal, marais acide, toundra gelée. Dominez un monde pour faire venir son boss, puis passez au suivant."
        image="/images/alien-partie.jpg"
        alt="Une partie en cours : l'alien près de son vaisseau écrasé, un monstre attaqué, les objectifs et la carte à l'écran."
      />
      <Section titre="Les commandes" texte="Vous dirigez l'alien. Il attaque tout seul ce qui passe à sa portée.">
        <Tableau
          colonnes={["Appareil", "Se déplacer", "Bon à savoir"]}
          lignes={[
            ["Ordinateur", "ZQSD ou les flèches", "Échap ouvre le menu"],
            ["Manette", "Le joystick", "À brancher avant de lancer le jeu"],
            ["Téléphone", "Le joystick à l'écran", "Plus confortable à l'horizontale"],
          ]}
        />
      </Section>
      <Section titre="Avant de jouer">
        <Questions
          items={[
            { question: "Combien de temps faut-il pour le charger ?", reponse: "Le jeu pèse environ 80 Mo. Le premier chargement dépend de votre connexion : préférez le Wi-Fi sur téléphone." },
            { question: "Faut-il payer quelque chose ?", reponse: "Non. Le jeu contient une boutique avec des prix affichés, mais les achats sont simulés : aucun paiement n'est possible." },
            { question: "Ma partie est-elle gardée ?", reponse: "Oui, dans votre navigateur, avec trois emplacements. Si vous effacez les données du site, elle disparaît." },
            { question: "Avec quoi est-il fait ?", reponse: "Avec le moteur de jeu Godot, par un développeur et une IA qui travaillent ensemble." },
          ]}
        />
      </Section>
      <Appel
        offre="jeux"
        titre="Prêt à dévorer des monstres ?"
        texte="Le jeu s'ouvre dans la page. Le son démarre avec la partie."
        action={{ href: "/jeu/alien-devoreur/jouer", label: "Lancer Alien Dévoreur" }}
      />
    </>
  );
}
