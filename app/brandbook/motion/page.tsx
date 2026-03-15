"use client";

import { motion, AnimatePresence, useAnimation } from "framer-motion";
import { useState, useEffect } from "react";
import { Terminal, Play, RefreshCw } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.4, ease: "easeOut" as const },
});

function SectionHeader({ tag, title, subtitle }: { tag: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-2">
        <span className="label-micro text-[#ff0033]">{tag}</span>
        <div className="h-[1px] w-8" style={{ background: "rgba(255,0,51,0.2)" }} />
      </div>
      <h2 className="page-title mb-1">{title}</h2>
      {subtitle && <p className="text-xs text-[#525252] leading-relaxed">{subtitle}</p>}
    </div>
  );
}

/* ── Demo wrapper ── */
function DemoBox({ label, children, onReplay }: {
  label: string; children: React.ReactNode; onReplay?: () => void;
}) {
  return (
    <div className="glass-card overflow-hidden">
      <div
        className="flex items-center justify-between px-4 py-2.5"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.04)", background: "rgba(5,5,5,0.5)" }}
      >
        <span className="label-micro text-[#525252]">{label}</span>
        {onReplay && (
          <button
            onClick={onReplay}
            className="flex items-center gap-1.5 label-micro text-[#525252] hover:text-[#ff0033] transition-colors"
          >
            <RefreshCw size={10} />
            REPLAY
          </button>
        )}
      </div>
      <div
        className="flex items-center justify-center p-8 min-h-[120px] circuit-grid"
        style={{ background: "rgba(5,5,5,0.4)" }}
      >
        {children}
      </div>
    </div>
  );
}

/* ── Easing visualizer ── */
function EasingVisualizer({ name, curve, duration, color = "#ff0033" }: {
  name: string; curve: string; duration: number; color?: string;
}) {
  const [key, setKey] = useState(0);

  return (
    <div className="glass-card p-4">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-xs font-mono font-semibold text-[#f0f0f0]"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            {name}
          </div>
          <div className="label-micro mt-0.5">{duration}ms</div>
        </div>
        <button
          onClick={() => setKey((k) => k + 1)}
          className="label-micro text-[#525252] hover:text-[#ff0033] transition-colors flex items-center gap-1"
        >
          <Play size={9} />
          RUN
        </button>
      </div>

      {/* Track */}
      <div className="relative h-8 flex items-center">
        <div
          className="absolute left-0 right-0 h-[1px] opacity-20"
          style={{ background: color }}
        />
        <motion.div
          key={key}
          className="w-5 h-5 rounded-sm"
          style={{ background: color, boxShadow: `0 0 8px ${color}60` }}
          initial={{ x: 0 }}
          animate={{ x: "calc(100% + 8px)" }}
          transition={{
            duration: duration / 1000,
            ease: curve as any,
            delay: 0.1,
          }}
        />
      </div>

      <code
        className="block mt-3 text-[10px] text-[#525252] break-all"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        {curve}
      </code>
    </div>
  );
}

/* ── Preset demo: FadeIn ── */
function FadeInDemo() {
  const [key, setKey] = useState(0);
  return (
    <DemoBox label="fadeInUp — 400ms ease-out" onReplay={() => setKey((k) => k + 1)}>
      <motion.div
        key={key}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" as const }}
        className="glass-card px-6 py-3 text-sm font-mono text-[#f0f0f0]"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        SIGMA CARD
      </motion.div>
    </DemoBox>
  );
}

/* ── Preset demo: Stagger ── */
function StaggerDemo() {
  const [key, setKey] = useState(0);
  const items = ["Alcance", "Engajamento", "Seguidores", "Posts"];

  return (
    <DemoBox label="stagger-in — 50ms delay por filho" onReplay={() => setKey((k) => k + 1)}>
      <div className="flex gap-3 flex-wrap justify-center">
        {items.map((item, i) => (
          <motion.div
            key={`${key}-${i}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.35, ease: "easeOut" as const }}
            className="glass-card px-4 py-2"
          >
            <div className="label-micro text-[#525252]">{item}</div>
            <div className="text-sm font-bold text-[#ff0033] mt-1"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              {["182K", "4.8%", "48.2K", "247"][i]}
            </div>
          </motion.div>
        ))}
      </div>
    </DemoBox>
  );
}

/* ── Preset demo: Scale bounce ── */
function ScaleBounceDemo() {
  const [key, setKey] = useState(0);
  return (
    <DemoBox label="scaleIn — 350ms cubic-bezier(0.34,1.56,0.64,1)" onReplay={() => setKey((k) => k + 1)}>
      <motion.div
        key={key}
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }}
        className="w-16 h-16 rounded-lg flex items-center justify-center"
        style={{
          background: "rgba(255,0,51,0.1)",
          border: "1px solid rgba(255,0,51,0.3)",
          boxShadow: "0 0 20px rgba(255,0,51,0.15)",
        }}
      >
        <span className="text-2xl font-black text-gradient"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          S
        </span>
      </motion.div>
    </DemoBox>
  );
}

/* ── Preset demo: Glitch ── */
function GlitchDemo() {
  const [glitching, setGlitching] = useState(false);

  const triggerGlitch = () => {
    setGlitching(true);
    setTimeout(() => setGlitching(false), 350);
  };

  return (
    <DemoBox label="glitchShake — 300ms hover" onReplay={triggerGlitch}>
      <motion.div
        animate={glitching ? {
          x: [-2, 2, -1, 1, 0],
          transition: { duration: 0.3, times: [0, 0.2, 0.5, 0.8, 1] }
        } : {}}
        className="glass-card px-6 py-3 text-sm font-mono cursor-pointer"
        style={{ fontFamily: "'JetBrains Mono', monospace", color: "#ff0033" }}
        onHoverStart={triggerGlitch}
      >
        HOVER PARA GLITCH
      </motion.div>
    </DemoBox>
  );
}

/* ── Preset demo: Glow pulse ── */
function GlowPulseDemo() {
  return (
    <DemoBox label="glowPulse — 3s infinite">
      <div
        className="w-12 h-12 rounded-lg flex items-center justify-center animate-glow-pulse"
        style={{
          background: "rgba(255,0,51,0.08)",
          border: "1px solid rgba(255,0,51,0.3)",
        }}
      >
        <div className="w-2 h-2 rounded-full bg-[#ff0033]" />
      </div>
    </DemoBox>
  );
}

/* ── Preset demo: Radar pulse ── */
function RadarPulseDemo() {
  return (
    <DemoBox label="radarPulse — 2s ease-out infinite">
      <div className="relative w-10 h-10">
        <div className="absolute inset-0 rounded-full border border-[#ff0033] animate-radar-pulse" />
        <div className="absolute inset-0 rounded-full border border-[#ff0033] animate-radar-pulse stagger-3" />
        <div className="absolute inset-2 rounded-full bg-[#ff0033] opacity-80" />
      </div>
    </DemoBox>
  );
}

/* ── Preset demo: Count-up ── */
function CountUpDemo() {
  const [key, setKey] = useState(0);
  const [count, setCount] = useState(0);
  const target = 48200;

  useEffect(() => {
    if (key === 0) return;
    setCount(0);
    const start = performance.now();
    const duration = 800;

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [key]);

  return (
    <DemoBox label="countUp — 800ms cubic (1-(1-p)³)" onReplay={() => setKey((k) => k + 1)}>
      <div className="text-center">
        <div className="label-micro mb-1">SEGUIDORES</div>
        <div
          className="text-3xl font-black tabular-nums text-gradient"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          {count === 0 ? "––" : count.toLocaleString("pt-BR")}
        </div>
      </div>
    </DemoBox>
  );
}

/* ── Preset demo: Toast slide ── */
function ToastSlideDemo() {
  const [visible, setVisible] = useState(false);

  const showToast = () => {
    setVisible(true);
    setTimeout(() => setVisible(false), 2500);
  };

  return (
    <DemoBox label="toastIn — 350ms · toastOut — 350ms" onReplay={showToast}>
      <div className="w-full max-w-xs relative">
        <button
          onClick={showToast}
          className="w-full text-xs py-2 px-4 rounded-md font-mono"
          style={{
            background: "linear-gradient(135deg, #cc0029, #ff0033)",
            color: "#fff",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          DISPARAR TOAST
        </button>

        <AnimatePresence>
          {visible && (
            <motion.div
              initial={{ x: "110%", opacity: 0, scale: 0.95 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              exit={{ x: "110%", opacity: 0, scale: 0.9 }}
              transition={{ type: "tween", duration: 0.35 }}
              className="absolute right-0 top-full mt-2 z-10"
              style={{ width: "240px" }}
            >
              <div
                className="flex items-center gap-3 px-4 py-3 rounded-lg"
                style={{
                  background: "rgba(10,10,10,0.97)",
                  border: "1px solid rgba(34,197,94,0.3)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.6)",
                }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
                <span className="text-xs text-[#4ade80]"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  &gt; Post publicado!
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DemoBox>
  );
}

/* ── CRT effects demo ── */
function CRTDemo() {
  const [active, setActive] = useState(true);

  return (
    <DemoBox label="CRT / Scan Lines — efeito de tela">
      <div className="relative">
        <button
          onClick={() => setActive((v) => !v)}
          className="label-micro text-[#525252] hover:text-[#ff0033] transition-colors mb-4"
        >
          {active ? "DESATIVAR" : "ATIVAR"} CRT
        </button>
        <div
          className="relative w-48 h-24 rounded-lg overflow-hidden"
          style={{
            background: "rgba(5,5,5,0.9)",
            border: "1px solid rgba(255,0,51,0.2)",
          }}
        >
          {active && (
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)",
              }}
            />
          )}
          {active && (
            <div
              className="absolute left-0 right-0 h-[1px] pointer-events-none"
              style={{
                background: "rgba(255,0,51,0.12)",
                animation: "lineScan 3s linear infinite",
              }}
            />
          )}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-mono text-[#ff0033]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              SIGMA SYSTEM
            </span>
          </div>
        </div>
      </div>
    </DemoBox>
  );
}

/* ── PAGE ── */
export default function MotionPage() {
  return (
    <div className="p-8 md:p-10 max-w-4xl">
      {/* Breadcrumb */}
      <div
        className="flex items-center gap-2 mb-8 text-xs text-[#525252]"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        <Terminal size={12} className="text-[#ff0033]" />
        <span>C:\SIGMA\brandbook\motion&gt;</span>
        <span className="animate-cursor-blink text-[#ff0033]">_</span>
      </div>

      {/* ── CURVAS ── */}
      <motion.section className="mb-14" {...fadeUp(0)}>
        <SectionHeader
          tag="01 · EASING"
          title="Curvas de Easing"
          subtitle="Toda transição usa uma das 3 curvas do sistema. Nunca use linear ou ease puro."
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <EasingVisualizer
            name="UI Padrão"
            curve="cubic-bezier(0.4,0,0.2,1)"
            duration={300}
          />
          <EasingVisualizer
            name="Bounce / Celebração"
            curve="cubic-bezier(0.34,1.56,0.64,1)"
            duration={400}
            color="#ff6680"
          />
          <EasingVisualizer
            name="Entrada Suave"
            curve="easeOut"
            duration={400}
            color="#cc0029"
          />
        </div>

        {/* Tabela de durations */}
        <div className="glass-card p-5 mt-4">
          <div className="label-sm mb-3">Durações por Contexto</div>
          {[
            { context: "Micro-interações (hover, press)", range: "80–150ms", curve: "ease" },
            { context: "Transições de UI (fade, slide)", range: "200–350ms", curve: "cubic-bezier(0.4,0,0.2,1)" },
            { context: "Entradas de página", range: "300–500ms", curve: "ease-out" },
            { context: "Celebrações (achievement, toast)", range: "400–600ms", curve: "bounce" },
            { context: "Animações infinitas (pulse, scan)", range: "1500–4000ms", curve: "ease-in-out" },
          ].map((row) => (
            <div
              key={row.context}
              className="flex items-center justify-between py-2.5"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}
            >
              <span className="text-xs text-[#a3a3a3]">{row.context}</span>
              <div className="text-right shrink-0 ml-4">
                <div className="text-xs font-mono text-[#ff0033]"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  {row.range}
                </div>
                <div className="label-micro">{row.curve}</div>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      <div className="divider-sweep mb-14" />

      {/* ── PRESETS ── */}
      <motion.section className="mb-14" {...fadeUp(0.1)}>
        <SectionHeader
          tag="02 · PRESETS"
          title="Presets de Animação"
          subtitle="8 presets prontos. Clique em REPLAY para assistir novamente."
        />

        <div className="space-y-3">
          <FadeInDemo />
          <StaggerDemo />
          <ScaleBounceDemo />
          <ToastSlideDemo />
        </div>
      </motion.section>

      <div className="divider-sweep mb-14" />

      {/* ── EFEITOS ESPECIAIS ── */}
      <motion.section className="mb-14" {...fadeUp(0.2)}>
        <SectionHeader
          tag="03 · EFEITOS"
          title="Efeitos Especiais"
          subtitle="Efeitos CRT, glow, glitch e radar — a personalidade visual do SIGMA."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <GlowPulseDemo />
          <RadarPulseDemo />
          <GlitchDemo />
          <CRTDemo />
          <CountUpDemo />

          {/* Waveform */}
          <DemoBox label="waveBar — 1.2s ease-in-out infinite">
            <div className="flex items-end gap-1 h-10">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-3 bg-[#ff0033] rounded-sm origin-bottom animate-wave"
                  style={{
                    height: "100%",
                    animationDelay: `${i * 0.18}s`,
                    opacity: 0.5 + i * 0.12,
                  }}
                />
              ))}
            </div>
          </DemoBox>
        </div>
      </motion.section>

      <div className="divider-sweep mb-14" />

      {/* ── TABELA COMPLETA ── */}
      <motion.section {...fadeUp(0.3)}>
        <SectionHeader
          tag="04 · REFERÊNCIA"
          title="Biblioteca Completa de Animações"
        />

        <div className="glass-card overflow-hidden">
          <table className="w-full text-xs">
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                {["Animação", "Duração", "Uso", "Trigger"].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left label-micro"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { name: "fadeInUp", duration: "400ms", use: "Entrada padrão de elementos", trigger: "mount" },
                { name: "slideInLeft", duration: "400ms", use: "Sidebar, drawers, listas", trigger: "mount" },
                { name: "scaleIn", duration: "350ms", use: "Modais, dialogs, popovers", trigger: "mount" },
                { name: "stagger-in", duration: "50ms/filho", use: "Grids, listas de cards", trigger: "mount" },
                { name: "glitchShake", duration: "300ms", use: "Hover em elementos de destaque", trigger: "hover" },
                { name: "glowPulse", duration: "3s ∞", use: "Status indicators, CTAs", trigger: "sempre" },
                { name: "radarPulse", duration: "2s ∞", use: "Indicadores de status online", trigger: "sempre" },
                { name: "navGlowPulse", duration: "2s ∞", use: "Item ativo da navegação", trigger: "active" },
                { name: "logoPulse", duration: "4s ∞", use: "Logo mark no sidebar", trigger: "sempre" },
                { name: "waveBar", duration: "1.2s ∞", use: "Waveform no header", trigger: "sempre" },
                { name: "syncPulse", duration: "2s ∞", use: "Indicador de conexão live", trigger: "sempre" },
                { name: "crtFlicker", duration: "8s ∞", use: "Overlay scan lines global", trigger: "sempre" },
                { name: "countUp", duration: "800ms", use: "Métricas e KPIs ao montar", trigger: "mount" },
                { name: "toastIn/Out", duration: "350ms", use: "Notificações do sistema", trigger: "event" },
                { name: "skeletonShimmer", duration: "1.8s ∞", use: "Loading states", trigger: "loading" },
              ].map((row) => (
                <tr
                  key={row.name}
                  className="hover:bg-[rgba(255,0,51,0.02)] transition-colors"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}
                >
                  <td
                    className="px-4 py-2.5 font-semibold text-[#ff6680]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {row.name}
                  </td>
                  <td
                    className="px-4 py-2.5 text-[#525252] tabular-nums"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {row.duration}
                  </td>
                  <td className="px-4 py-2.5 text-[#a3a3a3]">{row.use}</td>
                  <td className="px-4 py-2.5">
                    <span
                      className="text-[9px] px-1.5 py-0.5 rounded"
                      style={{
                        background: "rgba(255,0,51,0.06)",
                        border: "1px solid rgba(255,0,51,0.12)",
                        color: "#ff6680",
                        fontFamily: "'JetBrains Mono', monospace",
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {row.trigger}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>
    </div>
  );
}
