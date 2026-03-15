"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Cpu, BookOpen, ChevronRight, Zap, ArrowRight, Terminal } from "lucide-react";

/* ── Boot sequence lines ── */
const BOOT_LINES = [
  { text: "SIGMA DESIGN SYSTEM v1.0", delay: 0, type: "title" },
  { text: "Inicializando kernel visual...", delay: 300, type: "info" },
  { text: "Carregando tokens de cor [89 vars]", delay: 600, type: "info" },
  { text: "Montando componentes base...", delay: 900, type: "info" },
  { text: "ERRO: Dependência externa não encontrada", delay: 1100, type: "error" },
  { text: "Bypass ativado — usando cache local... OK", delay: 1400, type: "success" },
  { text: "Verificando sistema de grid [4px base]", delay: 1700, type: "info" },
  { text: "Injetando animações CRT + glow...", delay: 2000, type: "info" },
  { text: "Sistema pronto. Acesso liberado.", delay: 2300, type: "success" },
] as const;

/* ── Seções do brandbook ── */
const SECTIONS = [
  {
    tag: "01",
    label: "Foundations",
    description: "Cores, tipografia, espaçamento, grid e tokens semânticos do sistema.",
    href: "/brandbook/foundations",
    icon: Cpu,
    stat: "89 tokens",
  },
  {
    tag: "02",
    label: "Components",
    description: "Átomos, moléculas e organismos prontos para o dashboard.",
    href: "/brandbook/components",
    icon: BookOpen,
    stat: "17 componentes",
  },
  {
    tag: "03",
    label: "Guidelines",
    description: "Princípios de uso, anti-patterns e voz da interface.",
    href: "/brandbook/guidelines",
    icon: ChevronRight,
    stat: "6 regras",
  },
  {
    tag: "04",
    label: "Motion",
    description: "Presets de animação, curvas de easing e demos interativos.",
    href: "/brandbook/motion",
    icon: Zap,
    stat: "8 presets",
  },
] as const;

/* ── Stats ── */
const STATS = [
  { label: "Tokens", value: "89" },
  { label: "Componentes", value: "17" },
  { label: "Cores", value: "24" },
  { label: "Performance", value: "<100ms" },
] as const;

/* ── Matrix rain background ── */
function MatrixRain() {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="absolute top-0 text-[10px] text-[#ff0033] opacity-[0.03]"
          style={{
            left: `${(i / 20) * 100}%`,
            fontFamily: "'JetBrains Mono', monospace",
            animation: `matrixScroll ${8 + (i % 5) * 2}s linear infinite`,
            animationDelay: `${(i * 0.4) % 5}s`,
            writingMode: "vertical-rl",
            lineHeight: "1",
            userSelect: "none",
          }}
        >
          {Array.from({ length: 30 })
            .map(() => (Math.random() > 0.5 ? "1" : "0"))
            .join("")}
        </div>
      ))}
    </div>
  );
}

/* ── Boot Screen ── */
function BootScreen({ onComplete }: { onComplete: () => void }) {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    BOOT_LINES.forEach((line, i) => {
      setTimeout(() => {
        setVisibleLines((prev) => [...prev, i]);
        setProgress(Math.round(((i + 1) / BOOT_LINES.length) * 100));
      }, line.delay);
    });

    const totalTime = BOOT_LINES[BOOT_LINES.length - 1].delay + 800;
    setTimeout(() => {
      setDone(true);
      setTimeout(onComplete, 600);
    }, totalTime);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ background: "#020202" }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <MatrixRain />

      {/* Scan line */}
      <div
        className="absolute left-0 right-0 h-[1px] pointer-events-none"
        style={{
          background: "rgba(255,0,51,0.15)",
          animation: "lineScan 4s linear infinite",
        }}
      />

      {/* Terminal box */}
      <motion.div
        className="relative w-full max-w-lg px-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ animation: done ? "bootGlitch 0.3s" : undefined }}
      >
        {/* Logo */}
        <div className="mb-8 text-center">
          <div
            className="text-5xl font-black text-gradient mb-2 neon-red"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            SIGMA
          </div>
          <div className="label-micro tracking-widest">DESIGN SYSTEM · v1.0</div>
        </div>

        {/* Terminal lines */}
        <div
          className="rounded-lg p-4 space-y-1.5 mb-6"
          style={{
            background: "rgba(5,5,5,0.9)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {BOOT_LINES.map((line, i) => (
            <AnimatePresence key={i}>
              {visibleLines.includes(i) && (
                <motion.div
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-start gap-2 text-xs"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  <span
                    className={
                      line.type === "error"
                        ? "text-[#ff0033]"
                        : line.type === "success"
                        ? "text-[#22c55e]"
                        : line.type === "title"
                        ? "text-[#f0f0f0]"
                        : "text-[#525252]"
                    }
                  >
                    {line.type === "error"
                      ? "! "
                      : line.type === "success"
                      ? "> "
                      : line.type === "title"
                      ? "# "
                      : "· "}
                  </span>
                  <span
                    className={
                      line.type === "error"
                        ? "text-[#ff6680]"
                        : line.type === "success"
                        ? "text-[#4ade80]"
                        : line.type === "title"
                        ? "text-[#f0f0f0] font-semibold"
                        : "text-[#525252]"
                    }
                  >
                    {line.text}
                    {i === visibleLines[visibleLines.length - 1] && !done && (
                      <span className="ml-1 animate-cursor-blink">_</span>
                    )}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          ))}
        </div>

        {/* Progress bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <span className="label-micro">CARREGANDO</span>
            <span
              className={`label-micro tabular-nums ${
                progress === 100 ? "text-[#22c55e]" : "text-[#ff0033]"
              }`}
            >
              {progress}%
            </span>
          </div>
          <div
            className="h-1 rounded-full overflow-hidden"
            style={{ background: "rgba(255,255,255,0.04)" }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{
                background:
                  progress === 100
                    ? "linear-gradient(90deg, #22c55e, #4ade80)"
                    : "linear-gradient(90deg, #cc0029, #ff0033)",
                boxShadow:
                  progress === 100
                    ? "0 0 8px rgba(34,197,94,0.5)"
                    : "0 0 8px rgba(255,0,51,0.5)",
              }}
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Section Card ── */
function SectionCard({
  section,
  index,
}: {
  section: (typeof SECTIONS)[number];
  index: number;
}) {
  const Icon = section.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.08, duration: 0.4, ease: "easeOut" as const }}
    >
      <Link href={section.href} className="group block h-full">
        <div className="glass-card glass-card-hover h-full p-5">
          {/* Top row */}
          <div className="flex items-start justify-between mb-4">
            <div
              className="flex items-center justify-center w-9 h-9 rounded-md"
              style={{
                background: "rgba(255,0,51,0.06)",
                border: "1px solid rgba(255,0,51,0.12)",
              }}
            >
              <Icon size={16} className="text-[#ff0033]" />
            </div>
            <span className="label-micro opacity-40">{section.tag}</span>
          </div>

          {/* Label */}
          <div
            className="text-base font-bold text-[#f0f0f0] mb-2 group-hover:text-gradient transition-all"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {section.label}
          </div>

          {/* Description */}
          <p className="text-xs text-[#525252] leading-relaxed mb-4">
            {section.description}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between">
            <span
              className="text-[10px] font-mono text-[#525252]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {section.stat}
            </span>
            <ArrowRight
              size={13}
              className="text-[#525252] group-hover:text-[#ff0033] group-hover:translate-x-1 transition-all duration-200"
            />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/* ── Hero Page ── */
export default function BrandbookHome() {
  const [booted, setBooted] = useState(false);
  const [skipBoot, setSkipBoot] = useState(false);

  const handleComplete = () => setBooted(true);
  const handleSkip = () => { setBooted(true); setSkipBoot(true); };

  return (
    <>
      {/* Boot screen */}
      <AnimatePresence>
        {!booted && (
          <BootScreen onComplete={handleComplete} />
        )}
      </AnimatePresence>

      {/* Skip button */}
      {!booted && (
        <button
          onClick={handleSkip}
          className="fixed bottom-6 right-6 z-[101] label-micro text-[#525252] hover:text-[#ff0033] transition-colors px-3 py-1.5 border border-[rgba(255,255,255,0.06)] rounded-md"
        >
          PULAR →
        </button>
      )}

      {/* Main content */}
      <AnimatePresence>
        {booted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen p-8 md:p-10"
          >
            {/* Header */}
            <div className="mb-10">
              {/* Breadcrumb */}
              <div
                className="flex items-center gap-1.5 mb-6 text-xs text-[#525252]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <Terminal size={12} className="text-[#ff0033]" />
                <span>C:\SIGMA\brandbook&gt;</span>
                <span className="animate-cursor-blink text-[#ff0033]">_</span>
              </div>

              {/* Title block */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div className="label-micro mb-3 text-[#ff0033]">
                  SIGMA DESIGN SYSTEM · v1.0
                </div>
                <h1
                  className="text-3xl md:text-4xl font-black text-[#f0f0f0] leading-tight mb-4"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Visual Identity &
                  <br />
                  <span className="text-gradient">Design Language</span>
                </h1>
                <p className="text-sm text-[#525252] max-w-lg leading-relaxed">
                  Sistema de design do dashboard SIGMA — agência de marketing.
                  Tokens, componentes e princípios que definem cada pixel da interface.
                </p>
              </motion.div>
            </div>

            {/* Divider */}
            <div className="divider-sweep mb-10" />

            {/* Stats bar */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.06 }}
                  className="glass-card p-4"
                >
                  <div
                    className="text-xl font-bold tabular-nums text-gradient mb-1"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {stat.value}
                  </div>
                  <div className="label-micro">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Section grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {SECTIONS.map((section, i) => (
                <SectionCard key={section.tag} section={section} index={i} />
              ))}
            </div>

            {/* Footer bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center justify-between gap-4 pt-6"
              style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
            >
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-sync-pulse" />
                <span className="label-micro text-[#22c55e]">SISTEMA ATIVO</span>
              </div>
              <div className="flex items-center gap-4">
                {["DARK ONLY", "RED ACCENT", "MONO TYPE"].map((tag) => (
                  <span key={tag} className="label-micro opacity-40">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
