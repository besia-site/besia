/**
 * Logo BesIA : un B fait de quatre pièces, une par offre (sites, bots IA,
 * assets 3D, jeux). Couleurs issues des tokens de globals.css.
 * Animations : classes `bes-*` dans globals.css. `logo-vivant` sur un parent =
 * clin d'œil de temps en temps ; `logo-survol` = la pièce s'anime au survol.
 */

const CUT = "var(--color-background)";

type LogoProps = { className?: string };

function SitePiece() {
  return (
    <g>
      <path d="M8 0H42V42H0V8A8 8 0 0 1 8 0Z" fill="var(--color-accent)" />
      <g fill="none" stroke={CUT} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
        <path className="bes-ligne" d="M10 13H32" />
        <path className="bes-bloc" d="M10 22H32V32H10Z" />
      </g>
    </g>
  );
}

function BotEyes() {
  return (
    <g>
      <rect className="bes-oeil-g" x="57" y="13" width="6.5" height="16" rx="3.25" fill={CUT} />
      <rect className="bes-oeil-d" x="71" y="13" width="6.5" height="16" rx="3.25" fill={CUT} />
      <path
        className="bes-clin"
        d="M69 23Q74.25 16.5 79.5 23"
        fill="none"
        stroke={CUT}
        strokeWidth={4.5}
        strokeLinecap="round"
      />
    </g>
  );
}

function BotPiece() {
  return (
    <g>
      <path d="M48 0H69A21 21 0 0 1 69 42H48Z" fill="var(--color-accent-2)" />
      <BotEyes />
    </g>
  );
}

function AssetPiece() {
  return (
    <g>
      <path d="M0 48H42V90H8A8 8 0 0 1 0 82Z" fill="var(--color-warning)" />
      <path
        className="bes-cube"
        d="M21 57L32 63V75L21 81L10 75V63ZM10 63L21 69L32 63M21 69V81"
        fill="none"
        stroke={CUT}
        strokeWidth={4}
        strokeLinejoin="round"
      />
    </g>
  );
}

function GamePiece() {
  return (
    <g>
      <path d="M48 48H75A21 21 0 0 1 75 90H48Z" fill="var(--color-danger)" />
      <path className="bes-croix" d="M64 60V78M55 69H73" stroke={CUT} strokeWidth={6.5} strokeLinecap="round" />
      <circle className="bes-bouton" cx="83" cy="69" r="3.8" fill={CUT} />
    </g>
  );
}

/** Logo complet : symbole + nom. Le nom suit la couleur du texte. */
export function Logo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 378.5 90" role="img" aria-label="BesIA" className={className}>
      <SitePiece />
      <BotPiece />
      <AssetPiece />
      <GamePiece />
      <g transform="translate(0 80)" fill="currentColor">
        <path d="M126.6 0V-11.6H135.8V-58.4H126.6V-70H162.6Q169 -70 173.8 -67.8Q178.5 -65.7 181.2 -61.8Q183.8 -57.8 183.8 -52.3V-51.3Q183.8 -46.5 182 -43.5Q180.2 -40.4 177.8 -38.8Q175.3 -37.1 173.1 -36.4V-34.6Q175.3 -34 177.9 -32.4Q180.5 -30.7 182.3 -27.6Q184.2 -24.5 184.2 -19.5V-18.5Q184.2 -12.7 181.5 -8.6Q178.8 -4.4 174.1 -2.2Q169.3 0 163 0ZM149 -12H161.4Q165.7 -12 168.3 -14.1Q171 -16.2 171 -20.1V-21.1Q171 -25 168.4 -27.1Q165.8 -29.2 161.4 -29.2H149ZM149 -41.2H161.2Q165.3 -41.2 167.9 -43.3Q170.6 -45.4 170.6 -49.1V-50.1Q170.6 -53.9 168 -56Q165.4 -58 161.2 -58H149Z" />
        <path d="M216 1.4Q208.6 1.4 203 -1.8Q197.3 -4.9 194.2 -10.7Q191 -16.4 191 -24.2V-25.4Q191 -33.2 194.1 -39Q197.2 -44.7 202.8 -47.9Q208.4 -51 215.8 -51Q223.1 -51 228.5 -47.8Q233.9 -44.5 236.9 -38.8Q239.9 -33 239.9 -25.4V-21.1H203.8Q204 -16 207.6 -12.8Q211.2 -9.6 216.4 -9.6Q221.7 -9.6 224.2 -11.9Q226.7 -14.2 228 -17L238.3 -11.6Q236.9 -9 234.2 -6Q231.6 -2.9 227.2 -0.8Q222.8 1.4 216 1.4ZM203.9 -30.5H227.1Q226.7 -34.8 223.7 -37.4Q220.6 -40 215.7 -40Q210.6 -40 207.6 -37.4Q204.6 -34.8 203.9 -30.5Z" />
        <path d="M269.7 1.4Q260 1.4 253.8 -2.8Q247.6 -7 246.3 -14.8L257.9 -17.8Q258.6 -14.3 260.2 -12.3Q261.9 -10.3 264.4 -9.4Q266.8 -8.6 269.7 -8.6Q274.1 -8.6 276.2 -10.2Q278.3 -11.7 278.3 -14Q278.3 -16.3 276.3 -17.6Q274.3 -18.8 269.9 -19.6L267.1 -20.1Q261.9 -21.1 257.6 -22.9Q253.3 -24.6 250.7 -27.7Q248.1 -30.8 248.1 -35.7Q248.1 -43.1 253.5 -47Q258.9 -51 267.7 -51Q276 -51 281.5 -47.3Q287 -43.6 288.7 -37.6L277 -34Q276.2 -37.8 273.8 -39.4Q271.3 -41 267.7 -41Q264.1 -41 262.2 -39.8Q260.3 -38.5 260.3 -36.3Q260.3 -33.9 262.3 -32.8Q264.3 -31.6 267.7 -31L270.5 -30.5Q276.1 -29.5 280.7 -27.9Q285.2 -26.2 287.9 -23.2Q290.5 -20.1 290.5 -14.9Q290.5 -7.1 284.9 -2.9Q279.2 1.4 269.7 1.4Z" />
        <path d="M299.1 0V-70H312.3V0Z" />
        <path d="M318.7 0 337.1 -70H360.1L378.5 0H364.9L361.1 -15.4H336.1L332.3 0ZM339.2 -27.6H358L349.5 -61.7H347.7Z" />
      </g>
    </svg>
  );
}

/** Symbole seul, avec ses dessins (ouverture d'une page générale). */
export function LogoSymbole({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 96 90" aria-hidden="true" className={className}>
      <SitePiece />
      <BotPiece />
      <AssetPiece />
      <GamePiece />
    </svg>
  );
}

/** Symbole en très petite taille : les quatre blocs, sans les dessins. */
export function LogoMini({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 96 90" aria-hidden="true" className={className}>
      <path d="M8 0H42V42H0V8A8 8 0 0 1 8 0Z" fill="var(--color-accent)" />
      <path d="M48 0H69A21 21 0 0 1 69 42H48Z" fill="var(--color-accent-2)" />
      <path d="M0 48H42V90H8A8 8 0 0 1 0 82Z" fill="var(--color-warning)" />
      <path d="M48 48H75A21 21 0 0 1 75 90H48Z" fill="var(--color-danger)" />
    </svg>
  );
}

const pieces = {
  sites: { viewBox: "0 0 42 42", Piece: SitePiece },
  bots: { viewBox: "48 0 42 42", Piece: BotPiece },
  assets: { viewBox: "0 48 42 42", Piece: AssetPiece },
  jeux: { viewBox: "48 48 48 42", Piece: GamePiece },
} as const;

/** Une pièce seule, utilisée comme icône d'une offre. */
export function LogoPiece({ name, className }: LogoProps & { name: keyof typeof pieces }) {
  const { viewBox, Piece } = pieces[name];
  return (
    <svg viewBox={viewBox} aria-hidden="true" className={className}>
      <Piece />
    </svg>
  );
}

/** Cinquième pièce, dans le même style, pour la démo agenda (absente du logo). */
export function AgendaPiece({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 42 42" aria-hidden="true" className={className}>
      <path d="M0 0H34A8 8 0 0 1 42 8V42H0Z" fill="var(--color-success)" />
      <g fill="none" stroke={CUT} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round">
        <path d="M10 13H32V32H10ZM10 20H32" />
        <path d="M15.5 9V12M26.5 9V12" />
      </g>
    </svg>
  );
}

/** Visage de Bes, seul (bouton rond du chat). */
export function BesFace({ className }: LogoProps) {
  return (
    <svg viewBox="51 5 33 32" aria-hidden="true" className={className}>
      <BotEyes />
    </svg>
  );
}
