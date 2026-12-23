/**
 * Blocs du design system BesIA. Une page = une suite de ces blocs, rien d'autre.
 * Règles : design-system/REGLES.md. Styles : app/besia.css (copie, ne pas modifier).
 */
import Image from "next/image";
import Link from "next/link";
import type { InputHTMLAttributes, ReactNode } from "react";
import { Button } from "./Button";
import { LogoPiece, LogoSymbole } from "./Logo";

export type Offre = "sites" | "bots" | "assets" | "jeux";
type Action = { href: string; label: string };

/** 1. Ouverture : premier bloc, une seule fois. `offre` absente = logo entier. */
export function Ouverture({ offre, titre, chapo, action, action2 }: { offre?: Offre; titre: string; chapo: string; action?: Action; action2?: Action }) {
  return (
    <section className="bs-ouverture">
      <div className="bs-cadre bs-ouverture-grille">
        <div>
          <h1 className="bs-h1">{titre}</h1>
          <p className="bs-chapo">{chapo}</p>
          {action ? (
            <div className="bs-actions">
              <Button href={action.href} size="lg">{action.label}</Button>
              {action2 ? <Button href={action2.href} variant="secondary" size="lg">{action2.label}</Button> : null}
            </div>
          ) : null}
        </div>
        <div className="bs-ouverture-visuel logo-vivant logo-survol">
          {offre ? <LogoPiece name={offre} /> : <LogoSymbole />}
        </div>
      </div>
    </section>
  );
}

/** 2. Section : titre + texte court, puis un bloc de contenu. */
export function Section({ titre, texte, id, children }: { titre: string; texte?: string; id?: string; children: ReactNode }) {
  return (
    <section className="bs-section" id={id}>
      <div className="bs-cadre">
        <h2 className="bs-h2">{titre}</h2>
        {texte ? <p className="bs-texte">{texte}</p> : null}
        <div className="bs-section-corps">{children}</div>
      </div>
    </section>
  );
}

/** 3a. Offres : cartes avec une pièce du logo. À mettre dans une Section. */
export function Offres({ items }: { items: { offre: Offre; titre: string; texte: string; lien?: Action }[] }) {
  return (
    <ul className={`bs-grille ${items.length === 4 ? "bs-grille-4" : items.length % 3 === 0 ? "bs-grille-3" : ""}`}>
      {items.map((item) => (
        <li key={item.titre} className="bs-carte logo-survol">
          <span className="bs-carte-piece"><LogoPiece name={item.offre} /></span>
          <h3 className="bs-h3">{item.titre}</h3>
          <p className="bs-texte">{item.texte}</p>
          {item.lien ? <p className="bs-carte-pied"><Link className="bs-lien" href={item.lien.href}>{item.lien.label}</Link></p> : null}
        </li>
      ))}
    </ul>
  );
}

/** 3b. Points : cartes sans image, pour des informations de même niveau. */
export function Points({ items }: { items: { titre: string; texte: string }[] }) {
  return (
    <ul className={`bs-grille ${items.length % 3 === 0 ? "bs-grille-3" : ""}`}>
      {items.map((item) => (
        <li key={item.titre} className="bs-carte">
          <h3 className="bs-h3">{item.titre}</h3>
          <p className="bs-texte">{item.texte}</p>
        </li>
      ))}
    </ul>
  );
}

/** 4. Duo : une explication et un panneau de couleur avec une liste courte. */
export function Duo({ offre, titre, texte, panneau, liste, action }: { offre: Offre; titre: string; texte: string; panneau: string; liste: string[]; action?: Action }) {
  return (
    <section className="bs-section">
      <div className="bs-cadre bs-duo">
        <div>
          <h2 className="bs-h2">{titre}</h2>
          <p className="bs-chapo">{texte}</p>
          {action ? <div className="bs-actions"><Button href={action.href} variant="secondary">{action.label}</Button></div> : null}
        </div>
        <div className={`bs-panneau bs-${offre}`}>
          <h3 className="bs-h3">{panneau}</h3>
          <ul className="bs-panneau-liste">
            {liste.map((ligne) => <li key={ligne}>{ligne}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** 4 bis. Vitrine : une explication et une vraie image du produit. */
export function Vitrine({ titre, texte, image, alt, action }: { titre: string; texte: string; image: string; alt: string; action?: Action }) {
  return (
    <section className="bs-section">
      <div className="bs-cadre bs-duo bs-vitrine">
        <div>
          <h2 className="bs-h2">{titre}</h2>
          <p className="bs-chapo">{texte}</p>
          {action ? <div className="bs-actions"><Button href={action.href}>{action.label}</Button></div> : null}
        </div>
        <Image className="bs-image" src={image} alt={alt} width={1280} height={720} sizes="(min-width: 64rem) 34rem, 100vw" />
      </div>
    </section>
  );
}

/** 4 ter. Capture : une vraie image, en grand. À mettre dans une Section. */
export function Capture({ image, alt, legende }: { image: string; alt: string; legende?: string }) {
  return (
    <figure className="bs-capture">
      <Image className="bs-image" src={image} alt={alt} width={1280} height={720} sizes="(min-width: 72rem) 69rem, 100vw" />
      {legende ? <figcaption>{legende}</figcaption> : null}
    </figure>
  );
}

/** 5. Étapes : un vrai déroulé, dans l'ordre. À mettre dans une Section. */
export function Etapes({ offre = "sites", items }: { offre?: Offre; items: { titre: string; texte: string }[] }) {
  return (
    <ol className={`bs-etapes bs-${offre}`}>
      {items.map((item) => (
        <li key={item.titre}>
          <h3 className="bs-h3">{item.titre}</h3>
          <p className="bs-texte">{item.texte}</p>
        </li>
      ))}
    </ol>
  );
}

/** 6. Tableau : comparer. La première colonne nomme la ligne. */
export function Tableau({ colonnes, lignes }: { colonnes: string[]; lignes: string[][] }) {
  return (
    <div className="bs-tableau-cadre" tabIndex={0} role="region" aria-label={colonnes.join(", ")}>
      <table className="bs-tableau">
        <thead><tr>{colonnes.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>
          {lignes.map((ligne) => (
            <tr key={ligne[0]}>
              <th scope="row">{ligne[0]}</th>
              {ligne.slice(1).map((cellule, i) => <td key={colonnes[i + 1]}>{cellule}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** 7. Questions : réponses repliées. À mettre dans une Section. */
export function Questions({ items }: { items: { question: string; reponse: string }[] }) {
  return (
    <div className="bs-questions">
      {items.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <p>{item.reponse}</p>
        </details>
      ))}
    </div>
  );
}

/** 8. Appel : dernier bloc, une seule fois. */
export function Appel({ offre, titre, texte, action }: { offre: Offre; titre: string; texte: string; action: Action }) {
  return (
    <section className="bs-appel">
      <div className="bs-cadre">
        <div className={`bs-panneau bs-${offre}`}>
          <h2 className="bs-h2">{titre}</h2>
          <p className="bs-texte">{texte}</p>
          <div className="bs-actions"><Button href={action.href} variant="sombre" size="lg">{action.label}</Button></div>
        </div>
      </div>
    </section>
  );
}

/** 9. Champ de formulaire, avec son intitulé. */
export function Champ({ label, aide, multiligne = false, ...rest }: InputHTMLAttributes<HTMLInputElement> & { label: string; aide?: string; multiligne?: boolean }) {
  return (
    <label className="bs-champ">
      {label}
      {multiligne ? <textarea name={rest.name} required={rest.required} placeholder={rest.placeholder} /> : <input {...rest} />}
      {aide ? <span className="bs-aide">{aide}</span> : null}
    </label>
  );
}

/** 9 bis. Formulaire : seulement si `action` est une vraie adresse de réception. */
export function Formulaire({ action, bouton, children }: { action: string; bouton: string; children: ReactNode }) {
  return (
    <form className="bs-formulaire" action={action} method="post">
      {children}
      <div><Button type="submit">{bouton}</Button></div>
    </form>
  );
}

/** Note : précision discrète sous un bloc (données simulées, à confirmer…). */
export function Note({ children }: { children: ReactNode }) {
  return <p className="bs-note">{children}</p>;
}
