"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Mini-jeu « Nova Dodge » (Module 5) — endless dodge game autonome.
 *
 * - Boucle complète : titre → jeu → game over → reboot.
 * - Contrôles : ← → / Espace au clavier, glisser/tap au tactile.
 * - Score temps réel + meilleur score et top 5 persistés en localStorage.
 * - requestAnimationFrame avec delta-time : stable à 60 FPS, indépendant
 *   du framerate de l'écran.
 * - Les écouteurs clavier n'interceptent QUE les flèches/Espace pendant que
 *   la partie est en cours : le scroll de la page et le widget chatbot ne
 *   sont jamais bloqués.
 */

type Phase = "title" | "playing" | "gameover";

type Obstacle = {
  x: number;
  y: number;
  w: number;
  h: number;
  speed: number;
  hue: number;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  hue: number;
};

const LOGICAL_W = 480;
const LOGICAL_H = 640;
const PLAYER_W = 34;
const PLAYER_H = 34;
const PLAYER_Y = LOGICAL_H - 70;
const BASE_SPEED = 220; // px/s au départ
const SPEED_RAMP = 9; // accélération par seconde de jeu
const SCORE_TOP5_KEY = "***";
const SCORE_TOP5_LIMIT = 5;

function loadTop5(): number[] {
  try {
    const raw = window.localStorage.getItem(SCORE_TOP5_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((n): n is number => typeof n === "number" && Number.isFinite(n) && n >= 0)
      .sort((a, b) => b - a)
      .slice(0, SCORE_TOP5_LIMIT);
  } catch {
    return [];
  }
}

function saveScore(score: number): number[] {
  try {
    const next = [...loadTop5(), score].sort((a, b) => b - a).slice(0, SCORE_TOP5_LIMIT);
    window.localStorage.setItem(SCORE_TOP5_KEY, JSON.stringify(next));
    return next;
  } catch {
    return [score];
  }
}

export function DodgeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<Phase>("title");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [top5, setTop5] = useState<number[]>([]);
  const [isNewRecord, setIsNewRecord] = useState(false);

  // État mutable du jeu (hors React pour la boucle rAF).
  const stateRef = useRef({
    phase: "title" as Phase,
    playerX: LOGICAL_W / 2,
    targetX: LOGICAL_W / 2,
    obstacles: [] as Obstacle[],
    particles: [] as Particle[],
    elapsed: 0,
    score: 0,
    spawnTimer: 0,
    shake: 0,
    keys: { left: false, right: false },
    pointerActive: false,
  });
  const rafRef = useRef(0);
  const lastTimeRef = useRef(0);
  const bestRef = useRef(0);

  // Meilleur score au montage.
  useEffect(() => {
    const stored = loadTop5();
    setTop5(stored);
    const currentBest = stored[0] ?? 0;
    setBest(currentBest);
    bestRef.current = currentBest;
  }, []);

  const startGame = useCallback(() => {
    const s = stateRef.current;
    s.phase = "playing";
    s.playerX = LOGICAL_W / 2;
    s.targetX = LOGICAL_W / 2;
    s.obstacles = [];
    s.particles = [];
    s.elapsed = 0;
    s.score = 0;
    s.spawnTimer = 0.4;
    s.shake = 0;
    s.keys.left = false;
    s.keys.right = false;
    setPhase("playing");
    setScore(0);
    setIsNewRecord(false);
    // Focus sur le canvas : les flèches/Espace pilotent le jeu, pas la page.
    canvasRef.current?.focus({ preventScroll: true });
  }, []);

  const endGame = useCallback(() => {
    const s = stateRef.current;
    s.phase = "gameover";
    s.shake = 0.5;
    // Explosion de particules au point de collision.
    for (let i = 0; i < 26; i++) {
      const angle = (Math.PI * 2 * i) / 26 + Math.random() * 0.4;
      const speed = 90 + Math.random() * 220;
      s.particles.push({
        x: s.playerX,
        y: PLAYER_Y + PLAYER_H / 2,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.9 + Math.random() * 0.5,
        hue: 265 + Math.random() * 60,
      });
    }
    const finalScore = Math.floor(s.score);
    const nextTop = saveScore(finalScore);
    setTop5(nextTop);
    const record = finalScore > bestRef.current;
    if (record) {
      bestRef.current = finalScore;
      setBest(finalScore);
      setIsNewRecord(true);
    }
    setPhase("gameover");
  }, []);

  // Boucle principale : rendu + simulation.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = LOGICAL_W * dpr;
      canvas.height = LOGICAL_H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const spawnObstacle = () => {
      const s = stateRef.current;
      const w = 26 + Math.random() * 54;
      s.obstacles.push({
        x: Math.random() * (LOGICAL_W - w),
        y: -40,
        w,
        h: 22 + Math.random() * 26,
        speed: BASE_SPEED + s.elapsed * SPEED_RAMP * 0.35 + Math.random() * 60,
        hue: 250 + Math.random() * 90,
      });
    };

    const update = (dt: number) => {
      const s = stateRef.current;
      if (s.phase !== "playing") {
        // Particules de fin de partie continuent de tomber joliment.
        s.particles = s.particles.filter((p) => {
          p.life -= dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 320 * dt;
          return p.life > 0;
        });
        if (s.shake > 0) s.shake = Math.max(0, s.shake - dt);
        return;
      }

      s.elapsed += dt;
      s.score += dt * 10; // 10 points/seconde de survie
      setScore(Math.floor(s.score));

      // Déplacement joueur : clavier (accéléré) ou pointeur (suivi doux).
      const keyboardSpeed = 420;
      if (s.keys.left) s.targetX -= keyboardSpeed * dt;
      if (s.keys.right) s.targetX += keyboardSpeed * dt;
      s.targetX = Math.max(PLAYER_W / 2, Math.min(LOGICAL_W - PLAYER_W / 2, s.targetX));
      s.playerX += (s.targetX - s.playerX) * Math.min(1, dt * 14);

      // Apparition d'obstacles : cadence qui monte avec le temps.
      s.spawnTimer -= dt;
      if (s.spawnTimer <= 0) {
        spawnObstacle();
        s.spawnTimer = Math.max(0.28, 0.85 - s.elapsed * 0.012);
      }

      // Obstacles + collisions (AABB avec marge généreuse pour l'équité).
      const margin = 5;
      s.obstacles = s.obstacles.filter((o) => {
        o.y += o.speed * dt;
        const hit =
          s.playerX - PLAYER_W / 2 + margin < o.x + o.w - margin &&
          s.playerX + PLAYER_W / 2 - margin > o.x + margin &&
          PLAYER_Y + margin < o.y + o.h - margin &&
          PLAYER_Y + PLAYER_H - margin > o.y + margin;
        if (hit) {
          endGame();
          return false;
        }
        return o.y < LOGICAL_H + 60;
      });

      if (s.shake > 0) s.shake = Math.max(0, s.shake - dt);
    };

    const draw = () => {
      const s = stateRef.current;
      ctx.save();
      if (s.shake > 0) {
        ctx.translate((Math.random() - 0.5) * s.shake * 18, (Math.random() - 0.5) * s.shake * 18);
      }

      // Fond spatial : dégradé + étoiles défilant lentement.
      const gradient = ctx.createLinearGradient(0, 0, 0, LOGICAL_H);
      gradient.addColorStop(0, "#0B0F19");
      gradient.addColorStop(1, "#141a2e");
      ctx.fillStyle = gradient;
      ctx.fillRect(-20, -20, LOGICAL_W + 40, LOGICAL_H + 40);

      ctx.fillStyle = "rgba(255,255,255,0.35)";
      const starOffset = (s.elapsed * 40) % 40;
      for (let i = 0; i < 40; i++) {
        const x = ((i * 97) % LOGICAL_W) + 4;
        const y = ((i * 173) % (LOGICAL_H + 40)) - 20 + starOffset;
        const size = i % 5 === 0 ? 2 : 1;
        ctx.fillRect(x, y % (LOGICAL_H + 20), size, size);
      }

      // Obstacles : blocs néon.
      for (const o of s.obstacles) {
        ctx.fillStyle = `hsl(${o.hue} 70% 55%)`;
        ctx.shadowColor = `hsl(${o.hue} 80% 60%)`;
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.roundRect(o.x, o.y, o.w, o.h, 6);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = "rgba(255,255,255,0.22)";
        ctx.beginPath();
        ctx.roundRect(o.x + 3, o.y + 3, o.w - 6, 5, 3);
        ctx.fill();
      }

      // Joueur : vaisseau triangulaire violet avec traînée.
      if (s.phase !== "gameover") {
        const px = s.playerX;
        const py = PLAYER_Y;
        ctx.shadowColor = "rgba(124,92,255,0.9)";
        ctx.shadowBlur = 18;
        ctx.fillStyle = "#7C5CFF";
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px - PLAYER_W / 2, py + PLAYER_H);
        ctx.lineTo(px + PLAYER_W / 2, py + PLAYER_H);
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        ctx.beginPath();
        ctx.arc(px, py + PLAYER_H * 0.55, 4.5, 0, Math.PI * 2);
        ctx.fill();
        // Propulsion
        ctx.fillStyle = "rgba(124,92,255,0.45)";
        ctx.beginPath();
        ctx.moveTo(px - 7, py + PLAYER_H);
        ctx.lineTo(px, py + PLAYER_H + 12 + Math.random() * 8);
        ctx.lineTo(px + 7, py + PLAYER_H);
        ctx.closePath();
        ctx.fill();
      }

      // Particules (game over).
      for (const p of s.particles) {
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
        ctx.fillStyle = `hsl(${p.hue} 85% 62%)`;
        ctx.fillRect(p.x - 2.5, p.y - 2.5, 5, 5);
      }
      ctx.globalAlpha = 1;

      ctx.restore();
    };

    const loop = (time: number) => {
      const dt = Math.min((time - lastTimeRef.current) / 1000, 0.05); // clamp anti-saut
      lastTimeRef.current = time;
      update(dt);
      draw();
      rafRef.current = requestAnimationFrame(loop);
    };
    lastTimeRef.current = performance.now();
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [endGame]);

  // Clavier : uniquement pendant la partie, pour ne pas bloquer le scroll.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const s = stateRef.current;
      if (s.phase !== "playing") return;
      if (event.key === "ArrowLeft" || event.key === "a" || event.key === "q") {
        s.keys.left = true;
        event.preventDefault();
      } else if (event.key === "ArrowRight" || event.key === "d") {
        s.keys.right = true;
        event.preventDefault();
      }
    };
    const onKeyUp = (event: KeyboardEvent) => {
      const s = stateRef.current;
      if (event.key === "ArrowLeft" || event.key === "a" || event.key === "q") s.keys.left = false;
      if (event.key === "ArrowRight" || event.key === "d") s.keys.right = false;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  // Pointeur : glisser pour déplacer, tap pour (re)démarrer.
  const pointerX = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return ((event.clientX - rect.left) / rect.width) * LOGICAL_W;
  };

  const onPointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const s = stateRef.current;
    if (s.phase === "playing") {
      s.pointerActive = true;
      s.targetX = pointerX(event);
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  };

  const onPointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const s = stateRef.current;
    if (s.phase === "playing" && s.pointerActive) {
      s.targetX = pointerX(event);
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-md">
      <canvas
        ref={canvasRef}
        tabIndex={0}
        style={{ width: "100%", height: "auto", aspectRatio: `${LOGICAL_W} / ${LOGICAL_H}`, touchAction: "none" }}
        className="block rounded-2xl focus:outline-2 focus:outline-accent"
        onKeyDown={(event) => {
          // Restart au clavier UNIQUEMENT quand le canvas a le focus :
          // le scroll de la page (Espace) n'est jamais intercepté ailleurs.
          const s = stateRef.current;
          if ((event.key === " " || event.key === "Enter") && s.phase !== "playing") {
            event.preventDefault();
            startGame();
          }
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={() => (stateRef.current.pointerActive = false)}
        onPointerCancel={() => (stateRef.current.pointerActive = false)}
        aria-label="Nova Dodge — mini-jeu d'esquive"
        role="img"
      />

      {/* HUD score */}
      {phase === "playing" ? (
        <div className="pointer-events-none absolute left-4 top-4 rounded-lg bg-black/45 px-3 py-1.5 font-mono text-sm font-bold text-white backdrop-blur-sm">
          {score} pts
        </div>
      ) : null}

      {/* Écran titre */}
      {phase === "title" ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 rounded-2xl bg-black/60 px-6 text-center backdrop-blur-[2px]">
          <h2 className="font-display text-4xl font-bold tracking-tight text-white">
            Nova<span className="text-accent">Dodge</span>
          </h2>
          <p className="max-w-xs text-sm text-white/70">
            Esquivez les blocs néon le plus longtemps possible. La vitesse augmente sans cesse.
          </p>
          <button
            type="button"
            onClick={startGame}
            className="rounded-full bg-accent px-8 py-3 font-display text-lg font-semibold text-white shadow-[0_0_24px_rgba(124,92,255,0.55)] transition-transform hover:scale-105 cursor-pointer"
          >
            Jouer
          </button>
          <p className="text-xs text-white/50">
            ← → au clavier ou glissez au doigt
          </p>
          {top5.length > 0 ? (
            <p className="text-xs text-white/60">
              Meilleur score : <span className="font-bold text-accent">{top5[0]}</span>
            </p>
          ) : null}
        </div>
      ) : null}

      {/* Écran game over */}
      {phase === "gameover" ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-2xl bg-black/65 px-6 text-center backdrop-blur-[2px]">
          <h2 className="font-display text-3xl font-bold text-white">Game Over</h2>
          <p className="font-mono text-2xl font-bold text-accent">{score} pts</p>
          {isNewRecord ? (
            <p className="rounded-full bg-accent/20 px-4 py-1 text-sm font-semibold text-accent">
              🏆 Nouveau record !
            </p>
          ) : (
            <p className="text-sm text-white/60">
              Meilleur score : <span className="font-bold text-white">{best}</span>
            </p>
          )}
          <button
            type="button"
            onClick={startGame}
            className="rounded-full bg-accent px-8 py-3 font-display text-lg font-semibold text-white shadow-[0_0_24px_rgba(124,92,255,0.55)] transition-transform hover:scale-105 cursor-pointer"
          >
            Rejouer
          </button>
        </div>
      ) : null}

      {/* Top 5 local */}
      {top5.length > 0 ? (
        <div className="mt-4 rounded-card border border-border bg-surface p-4">
          <h3 className="mb-2 font-display text-sm font-semibold text-muted">
            Top 5 local (cet appareil)
          </h3>
          <ol className="flex flex-wrap gap-2">
            {top5.map((value, index) => (
              <li
                key={`${value}-${index}`}
                className="rounded-button border border-border bg-surface-raised px-3 py-1 font-mono text-sm"
              >
                {index + 1}. {value}
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </div>
  );
}