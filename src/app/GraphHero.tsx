"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type NodeKind = "core" | "hub" | "leaf";

type GraphNode = {
  id: string;
  label: string;
  kind: NodeKind;
  /** Posição de repouso em coordenadas normalizadas (0–1). */
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  /** Seção para onde o nó leva ao ser clicado. */
  href?: string;
  phase: number;
};

const RAW: Array<Omit<GraphNode, "x" | "y" | "vx" | "vy" | "phase">> = [
  { id: "core", label: "AI Engineer", kind: "core", hx: 0.5, hy: 0.5, r: 7 },

  { id: "alice", label: "Alice · watsonx", kind: "hub", hx: 0.235, hy: 0.3, r: 5.5, href: "#projects" },
  { id: "pas", label: "Vetor PAS", kind: "hub", hx: 0.785, hy: 0.335, r: 5.5, href: "#projects" },
  { id: "contradito", label: "ContraDito", kind: "hub", hx: 0.5, hy: 0.825, r: 5.5, href: "#projects" },

  // Satélites da Alice — avaliação de agente
  { id: "judge", label: "LLM-as-a-judge", kind: "leaf", hx: 0.085, hy: 0.185, r: 3 },
  { id: "playwright", label: "Playwright", kind: "leaf", hx: 0.075, hy: 0.42, r: 3 },
  { id: "kappa", label: "Cohen's κ", kind: "leaf", hx: 0.215, hy: 0.09, r: 3 },
  { id: "nlu", label: "NLU", kind: "leaf", hx: 0.17, hy: 0.555, r: 3 },

  // Satélites do Vetor PAS — ML e produto
  { id: "lgbm", label: "LightGBM", kind: "leaf", hx: 0.925, hy: 0.21, r: 3 },
  { id: "fastapi", label: "FastAPI", kind: "leaf", hx: 0.935, hy: 0.45, r: 3 },
  { id: "etl", label: "ETL · 64k", kind: "leaf", hx: 0.8, hy: 0.135, r: 3 },
  { id: "next", label: "Next.js", kind: "leaf", hx: 0.84, hy: 0.57, r: 3 },

  // Satélites do ContraDito — RAG
  { id: "qdrant", label: "Qdrant", kind: "leaf", hx: 0.33, hy: 0.885, r: 3 },
  { id: "embed", label: "BGE-M3", kind: "leaf", hx: 0.44, hy: 0.955, r: 3 },
  { id: "gemini", label: "Gemini", kind: "leaf", hx: 0.655, hy: 0.925, r: 3 },
  { id: "chunk", label: "chunking", kind: "leaf", hx: 0.665, hy: 0.72, r: 3 },
];

const EDGES: Array<[string, string]> = [
  ["core", "alice"],
  ["core", "pas"],
  ["core", "contradito"],
  ["alice", "judge"],
  ["alice", "playwright"],
  ["alice", "kappa"],
  ["alice", "nlu"],
  ["pas", "lgbm"],
  ["pas", "fastapi"],
  ["pas", "etl"],
  ["pas", "next"],
  ["contradito", "qdrant"],
  ["contradito", "embed"],
  ["contradito", "gemini"],
  ["contradito", "chunk"],
  // Arestas cruzadas: o que se repete entre os projetos.
  ["judge", "gemini"],
  ["fastapi", "next"],
  ["qdrant", "embed"],
  ["pas", "alice"],
];

const TEAL = "78, 227, 210";
const INK = "232, 240, 242";

/** Margem interna: os rótulos são desenhados acima dos nós e precisam caber. */
const PAD_X = 30;
const PAD_TOP = 34;
const PAD_BOTTOM = 18;

/** Converte a posição normalizada (0–1) para pixels dentro da área útil. */
const toPx = (hx: number, hy: number, w: number, h: number) => ({
  x: PAD_X + hx * Math.max(0, w - PAD_X * 2),
  y: PAD_TOP + hy * Math.max(0, h - PAD_TOP - PAD_BOTTOM),
});

export default function GraphHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodesRef = useRef<GraphNode[]>([]);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const sizeRef = useRef({ w: 0, h: 0 });
  const [hovered, setHovered] = useState<GraphNode | null>(null);
  const hoveredRef = useRef<GraphNode | null>(null);

  // Mantém a referência em sincronia sem reiniciar o loop de animação.
  useEffect(() => {
    hoveredRef.current = hovered;
  }, [hovered]);

  const seed = useCallback((w: number, h: number) => {
    nodesRef.current = RAW.map((n, i) => {
      const { x, y } = toPx(n.hx, n.hy, w, h);
      return { ...n, x, y, vx: 0, vy: 0, phase: i * 1.7 };
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // O canvas não resolve `var(--font-mono)` dentro de ctx.font, e o next/font
    // gera um nome de família com hash. Lemos a família já computada do próprio
    // canvas para que os rótulos usem a mesma fonte do resto da página.
    const monoFamily =
      getComputedStyle(canvas).getPropertyValue("--font-mono").trim() || "ui-monospace";

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sizeRef.current = { w: rect.width, h: rect.height };
      seed(rect.width, rect.height);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let raf = 0;
    let t = 0;

    const byId = (id: string) => nodesRef.current.find((n) => n.id === id);

    const draw = () => {
      const { w, h } = sizeRef.current;
      const nodes = nodesRef.current;
      const pointer = pointerRef.current;
      const hov = hoveredRef.current;
      t += 0.0055;

      ctx.clearRect(0, 0, w, h);

      // Física: deriva lenta + mola para a posição de repouso + repulsão do cursor.
      for (const n of nodes) {
        const { x: homeX, y: homeY } = toPx(n.hx, n.hy, w, h);

        if (!reduced) {
          n.vx += Math.cos(t + n.phase) * 0.012;
          n.vy += Math.sin(t * 1.3 + n.phase) * 0.012;
        }

        n.vx += (homeX - n.x) * 0.006;
        n.vy += (homeY - n.y) * 0.006;

        if (pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          const radius = 130;
          if (d2 < radius * radius && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const force = (1 - d / radius) * 1.6;
            n.vx += (dx / d) * force;
            n.vy += (dy / d) * force;
          }
        }

        n.vx *= 0.9;
        n.vy *= 0.9;
        n.x += n.vx;
        n.y += n.vy;
      }

      // Arestas primeiro, para ficarem atrás dos nós.
      for (const [a, b] of EDGES) {
        const na = byId(a);
        const nb = byId(b);
        if (!na || !nb) continue;

        const lit =
          hov && (hov.id === a || hov.id === b)
            ? 1
            : hov
              ? 0.12
              : na.kind === "core" || nb.kind === "core"
                ? 0.5
                : 0.26;

        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(nb.x, nb.y);
        ctx.strokeStyle = `rgba(${TEAL}, ${0.42 * lit})`;
        ctx.lineWidth = hov && (hov.id === a || hov.id === b) ? 1.3 : 0.8;
        ctx.stroke();
      }

      // Nós
      for (const n of nodes) {
        const dim = hov && hov.id !== n.id;
        const isHub = n.kind !== "leaf";

        if (isHub) {
          // Halo suave nos nós principais
          const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 5);
          g.addColorStop(0, `rgba(${TEAL}, ${dim ? 0.1 : 0.28})`);
          g.addColorStop(1, `rgba(${TEAL}, 0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * 5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, hov?.id === n.id ? n.r * 1.35 : n.r, 0, Math.PI * 2);
        ctx.fillStyle =
          n.kind === "core"
            ? `rgba(${INK}, ${dim ? 0.35 : 1})`
            : `rgba(${TEAL}, ${dim ? 0.25 : isHub ? 0.95 : 0.6})`;
        ctx.fill();

        // Rótulos: sempre nos principais, só no hover nos satélites.
        const showLabel = isHub || hov?.id === n.id;
        if (showLabel) {
          ctx.font = `500 ${n.kind === "leaf" ? 10 : 11}px ${monoFamily}, ui-monospace, monospace`;
          ctx.fillStyle =
            n.kind === "leaf"
              ? `rgba(${TEAL}, 0.95)`
              : `rgba(${INK}, ${dim ? 0.3 : 0.92})`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          // Prende o rótulo dentro da área útil: perto da borda ele deslocaria
          // para fora e ficaria cortado.
          const half = ctx.measureText(n.label).width / 2 + 4;
          const lx = Math.min(Math.max(n.x, half), Math.max(half, w - half));
          const ly = Math.max(n.y - n.r - 11, 10);
          ctx.fillText(n.label, lx, ly);
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [seed]);

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pointerRef.current = { x, y, active: true };

    let found: GraphNode | null = null;
    for (const n of nodesRef.current) {
      const dx = n.x - x;
      const dy = n.y - y;
      if (dx * dx + dy * dy < 20 * 20) {
        found = n;
        break;
      }
    }
    if (found?.id !== hoveredRef.current?.id) setHovered(found);
  };

  const onPointerLeave = () => {
    pointerRef.current = { x: -9999, y: -9999, active: false };
    setHovered(null);
  };

  const onClick = () => {
    const h = hoveredRef.current;
    if (h?.href) document.querySelector(h.href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onClick={onClick}
      className="block h-full w-full"
      style={{ cursor: hovered?.href ? "pointer" : "default" }}
      aria-hidden
    />
  );
}
