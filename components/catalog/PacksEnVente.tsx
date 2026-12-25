import Image from "next/image";
import { Button } from "@/components/Button";

/** Packs réellement vendus, sur itch.io. Prix en dollars : ceux de la boutique. */
const PACKS = [
  {
    nom: "Wobbletop Circus, personnages 3D",
    texte: "Six personnages de cirque en 3D, prêts à placer dans vos jeux, avec 87 animations chacun. Fichiers GLB, FBX et Blender.",
    image: "/images/pack-cirque.webp",
    alt: "Couverture du pack Wobbletop Circus : six personnages de cirque en 3D sur une piste.",
    prix: "À partir de 5 $",
    href: "https://sebulbaz.itch.io/wobbletop-circus",
  },
  {
    nom: "Haybell Farm, ferme cartoon",
    texte: "178 images de ferme sur fond transparent : animaux, bâtiments, cultures, clôtures et tracteurs, en 3 tailles.",
    image: "/images/pack-ferme-cartoon.webp",
    alt: "Couverture du pack Haybell Farm : une ferme en style cartoon avec sa grange et ses animaux.",
    prix: "À partir de 3 $",
    href: "https://sebulbaz.itch.io/haybell-farm",
  },
  {
    nom: "Haybell Farm Pixel, ferme en pixel art",
    texte: "175 dessins de ferme en pixel art, avec une palette commune de 80 couleurs et des versions agrandies.",
    image: "/images/pack-ferme-pixel.webp",
    alt: "Couverture du pack Haybell Farm Pixel : une ferme en pixel art avec sa grange et ses animaux.",
    prix: "À partir de 3 $",
    href: "https://sebulbaz.itch.io/haybell-farm-pixel",
  },
];
const LOT = "https://itch.io/s/248118/haybell-farm-bundle-cartoon-pixel-art";
const externe = { target: "_blank", rel: "noopener" } as const;

export function PacksEnVente() {
  return (
    <section id="packs" aria-labelledby="titre-packs" className="scroll-mt-24">
      <h2 id="titre-packs" className="font-display text-2xl font-bold">Packs en vente</h2>
      <p className="mt-2 max-w-2xl text-muted">
        Des personnages 3D et des dessins à utiliser dans vos jeux, y compris commerciaux. Vente et téléchargement sur
        itch.io, avec un échantillon gratuit pour chaque pack.
      </p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PACKS.map((pack) => (
          <li key={pack.href} className="flex flex-col overflow-hidden rounded-card border border-border bg-surface">
            <Image src={pack.image} alt={pack.alt} width={630} height={500} sizes="(min-width: 64rem) 23rem, (min-width: 40rem) 35rem, 100vw" className="h-auto w-full" />
            <div className="flex flex-1 flex-col gap-2 p-5">
              <h3 className="font-display text-lg font-semibold">{pack.nom}</h3>
              <p className="text-sm leading-relaxed text-muted">{pack.texte}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                <span className="font-display text-lg font-bold">{pack.prix}</span>
                <Button href={pack.href} aria-label={`Voir ${pack.nom} sur itch.io`} {...externe}>Voir sur itch.io</Button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-card border border-border bg-surface p-5">
        <div>
          <h3 className="font-display text-lg font-semibold">Les deux fermes ensemble</h3>
          <p className="mt-1 text-sm text-muted">À partir de 5 $, au lieu de 6 $ séparément.</p>
        </div>
        <Button href={LOT} variant="secondary" {...externe}>Voir le lot sur itch.io</Button>
      </div>
      <p className="bs-note">Images et modèles 3D créés avec une IA générative, puis triés et corrigés. Prix en dollars.</p>
    </section>
  );
}
