"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Terminal, Check, X, AlertTriangle, Info, Loader2, TrendingUp, Users, Eye, Heart, Zap } from "lucide-react";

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

function ComponentCard({ name, tag, description, children, status = "stable" }: {
  name: string; tag: string; description: string; children: React.ReactNode; status?: "stable" | "beta" | "wip";
}) {
  const statusMap = {
    stable: { label: "STABLE", color: "#22c55e", bg: "rgba(34,197,94,0.08)" },
    beta:   { label: "BETA",   color: "#f97316", bg: "rgba(249,115,22,0.08)" },
    wip:    { label: "WIP",    color: "#525252", bg: "rgba(82,82,82,0.08)" },
  };
  const s = statusMap[status];

  return (
    <div className="glass-card">
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-3"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}
      >
        <div>
          <div className="flex items-center gap-2">
            <span className="label-micro text-[#525252]">{tag}</span>
            <div
              className="text-sm font-semibold text-[#f0f0f0]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {name}
            </div>
          </div>
          <div className="label-micro mt-0.5">{description}</div>
        </div>
        <span
          className="text-[9px] font-mono px-2 py-0.5 rounded"
          style={{ background: s.bg, color: s.color, border: `1px solid ${s.color}30`, fontFamily: "'JetBrains Mono', monospace" }}
        >
          {s.label}
        </span>
      </div>
      {/* Preview */}
      <div
        className="px-5 py-6 circuit-grid"
        style={{ background: "rgba(5,5,5,0.5)" }}
      >
        {children}
      </div>
    </div>
  );
}

/* ── ATOMS ────────────────────────────────── */

/* Button */
function SigmaButton({ variant = "primary", size = "md", children, loading, disabled }: {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  loading?: boolean;
  disabled?: boolean;
}) {
  const [clicked, setClicked] = useState(false);
  const sizeMap = { sm: "px-3 py-1.5 text-[11px]", md: "px-4 py-2 text-xs", lg: "px-6 py-2.5 text-sm" };
  const variantMap = {
    primary: {
      background: "linear-gradient(135deg, #cc0029, #ff0033)",
      border: "1px solid rgba(255,0,51,0.4)",
      color: "#fff",
      hover: "0 0 20px rgba(255,0,51,0.3), 0 0 40px rgba(255,0,51,0.1)",
    },
    secondary: {
      background: "rgba(17,17,17,0.9)",
      border: "1px solid rgba(255,255,255,0.06)",
      color: "#a3a3a3",
    },
    danger: {
      background: "rgba(255,0,51,0.08)",
      border: "1px solid rgba(255,0,51,0.2)",
      color: "#ff1a4d",
    },
    ghost: {
      background: "transparent",
      border: "1px solid transparent",
      color: "#525252",
    },
  };
  const v = variantMap[variant];

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.96 }}
      onTap={() => { setClicked(true); setTimeout(() => setClicked(false), 150); }}
      disabled={disabled || loading}
      className={`inline-flex items-center gap-1.5 rounded-md font-semibold transition-all duration-200 ${sizeMap[size]}`}
      style={{
        ...v,
        opacity: disabled ? 0.4 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
        fontFamily: "'JetBrains Mono', monospace",
        letterSpacing: "0.04em",
      }}
    >
      {loading && <Loader2 size={12} className="animate-spin" />}
      {children}
    </motion.button>
  );
}

/* Badge */
function SigmaBadge({ variant = "default", children }: {
  variant?: "default" | "success" | "error" | "warning" | "info";
  children: React.ReactNode;
}) {
  const map = {
    default: { bg: "rgba(82,82,82,0.1)",    border: "rgba(82,82,82,0.2)",    color: "#737373" },
    success: { bg: "rgba(34,197,94,0.1)",   border: "rgba(34,197,94,0.25)",  color: "#22c55e" },
    error:   { bg: "rgba(255,0,51,0.1)",    border: "rgba(255,0,51,0.25)",   color: "#ff1a4d" },
    warning: { bg: "rgba(249,115,22,0.1)",  border: "rgba(249,115,22,0.25)", color: "#f97316" },
    info:    { bg: "rgba(59,130,246,0.1)",  border: "rgba(59,130,246,0.25)", color: "#3b82f6" },
  };
  const s = map[variant];
  return (
    <span
      className="sigma-badge"
      style={{ background: s.bg, border: `1px solid ${s.border}`, color: s.color }}
    >
      {children}
    </span>
  );
}

/* Input */
function SigmaInputDemo({ state = "default" }: { state?: "default" | "focus" | "error" | "disabled" }) {
  const [focused, setFocused] = useState(false);
  const isError = state === "error";
  const isDisabled = state === "disabled";

  return (
    <div className="relative">
      <input
        className="sigma-input"
        placeholder={
          state === "error" ? "Campo obrigatório"
          : state === "disabled" ? "Desabilitado"
          : "Digite aqui..."
        }
        disabled={isDisabled}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          borderColor: isError ? "rgba(255,0,51,0.5)" : focused ? "rgba(255,0,51,0.5)" : undefined,
          boxShadow: isError ? "0 0 0 3px rgba(255,0,51,0.08)" : undefined,
          opacity: isDisabled ? 0.4 : 1,
        }}
      />
      {isError && (
        <div className="flex items-center gap-1 mt-1">
          <X size={10} className="text-[#ff1a4d]" />
          <span className="text-[10px] text-[#ff1a4d]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            Campo obrigatório
          </span>
        </div>
      )}
    </div>
  );
}

/* ── MOLECULES ────────────────────────────── */

/* MetricCard */
function MetricCard({ label, value, change, trend, color = "#ff0033" }: {
  label: string; value: string; change: string; trend: "up" | "down"; color?: string;
}) {
  const isUp = trend === "up";

  return (
    <div className="glass-card p-4 relative overflow-hidden">
      {/* Glow bar bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(90deg, transparent, ${color}40, transparent)` }}
      />

      <div className="flex items-start justify-between mb-3">
        <div className="label-micro">{label}</div>
        <div
          className="flex items-center gap-1 text-[10px]"
          style={{
            color: isUp ? "#22c55e" : "#ff1a4d",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          <TrendingUp size={9} style={{ transform: isUp ? "none" : "scaleY(-1)" }} />
          {change}
        </div>
      </div>

      <div
        className="text-2xl font-black tabular-nums mb-2"
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          color: color,
          textShadow: `0 0 8px ${color}40`,
        }}
      >
        {value}
      </div>

      {/* Sparkline */}
      <div className="flex items-end gap-0.5 h-6">
        {[3, 5, 4, 7, 6, 8, 5, 9, 7, 10].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm transition-all"
            style={{
              height: `${h * 10}%`,
              background: i === 9 ? color : `${color}30`,
              opacity: 0.3 + i * 0.07,
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* ClientCard */
function ClientCard({ name, status, followers, engagement }: {
  name: string; status: "ativo" | "nominal" | "inativo"; followers: string; engagement: string;
}) {
  const statusMap = {
    ativo:    { label: "OPS ATIVAS", color: "#ff0033", bg: "rgba(255,0,51,0.08)" },
    nominal:  { label: "NOMINAL",    color: "#22c55e", bg: "rgba(34,197,94,0.06)" },
    inativo:  { label: "INATIVO",    color: "#525252", bg: "rgba(82,82,82,0.06)" },
  };
  const s = statusMap[status];

  return (
    <motion.div
      className="glass-card glass-card-hover overflow-hidden"
      whileHover={{ rotateX: 1, rotateY: 1 }}
      style={{ perspective: "800px" }}
    >
      {/* Classification bar */}
      <div
        className="h-0.5 w-full"
        style={{ background: `linear-gradient(90deg, ${s.color}80, ${s.color}20, transparent)` }}
      />

      <div className="p-4">
        {/* HUD corners */}
        <div className="relative mb-3">
          <div className="flex items-center justify-between">
            <div
              className="text-sm font-bold text-[#f0f0f0]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {name}
            </div>
            <span
              className="text-[9px] px-1.5 py-0.5 rounded font-mono"
              style={{ background: s.bg, color: s.color, fontFamily: "'JetBrains Mono', monospace" }}
            >
              {s.label}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="label-micro mb-1">SEGUIDORES</div>
            <div
              className="text-sm font-bold neon-red"
              style={{ color: "#ff0033", fontFamily: "'JetBrains Mono', monospace" }}
            >
              {followers}
            </div>
          </div>
          <div>
            <div className="label-micro mb-1">ENGAGEMENT</div>
            <div
              className="text-sm font-bold"
              style={{ color: "#22c55e", fontFamily: "'JetBrains Mono', monospace" }}
            >
              {engagement}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* Toast preview */
function ToastPreview({ type }: { type: "success" | "error" | "info" | "deploy" | "milestone" }) {
  const map = {
    success:   { prefix: "> ", label: "Post publicado com sucesso", color: "#4ade80", border: "rgba(34,197,94,0.3)", icon: Check },
    error:     { prefix: "! ", label: "Falha ao conectar com API", color: "#ff1a4d", border: "rgba(255,0,51,0.3)", icon: X },
    info:      { prefix: "# ", label: "Novo cliente adicionado",   color: "#a3a3a3", border: "rgba(255,255,255,0.1)", icon: Info },
    deploy:    { prefix: ">> ", label: "Campanha publicada — 3 redes", color: "#ff6680", border: "rgba(255,0,51,0.4)", icon: Zap },
    milestone: { prefix: "*** ", label: "Meta mensal atingida! 🎯",   color: "#fbbf24", border: "rgba(255,165,0,0.4)", icon: Zap },
  };
  const t = map[type];
  const Icon = t.icon;

  return (
    <div
      className="flex items-center gap-3 px-4 py-3 rounded-lg"
      style={{
        background: "rgba(10,10,10,0.95)",
        border: `1px solid ${t.border}`,
        boxShadow: `0 4px 20px rgba(0,0,0,0.5), 0 0 16px ${t.border}`,
      }}
    >
      <Icon size={14} style={{ color: t.color, flexShrink: 0 }} />
      <span
        className="text-xs"
        style={{
          color: t.color,
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        <span className="opacity-50">{t.prefix}</span>
        {t.label}
      </span>
    </div>
  );
}

/* ── PAGE ────────────────────────────────── */
export default function ComponentsPage() {
  return (
    <div className="p-8 md:p-10 max-w-4xl">
      {/* Breadcrumb */}
      <div
        className="flex items-center gap-2 mb-8 text-xs text-[#525252]"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        <Terminal size={12} className="text-[#ff0033]" />
        <span>C:\SIGMA\brandbook\components&gt;</span>
        <span className="animate-cursor-blink text-[#ff0033]">_</span>
      </div>

      {/* ── ÁTOMOS ── */}
      <motion.section className="mb-14" {...fadeUp(0)}>
        <SectionHeader
          tag="01 · ÁTOMOS"
          title="Componentes Base"
          subtitle="Unidades indivisíveis do sistema. Toda interface é construída a partir destes."
        />

        <div className="space-y-4">
          {/* Button */}
          <ComponentCard
            name="Button"
            tag="atom"
            description="4 variantes · 3 tamanhos · estados loading + disabled"
          >
            <div className="flex flex-wrap items-center gap-3">
              <SigmaButton variant="primary">Publicar</SigmaButton>
              <SigmaButton variant="secondary">Cancelar</SigmaButton>
              <SigmaButton variant="danger">Excluir</SigmaButton>
              <SigmaButton variant="ghost">Ver mais</SigmaButton>
              <SigmaButton variant="primary" loading>Enviando</SigmaButton>
              <SigmaButton variant="primary" disabled>Desabilitado</SigmaButton>
            </div>
            <div className="flex flex-wrap items-center gap-3 mt-4">
              <SigmaButton size="sm" variant="primary">Pequeno</SigmaButton>
              <SigmaButton size="md" variant="primary">Médio</SigmaButton>
              <SigmaButton size="lg" variant="primary">Grande</SigmaButton>
            </div>
          </ComponentCard>

          {/* Badge */}
          <ComponentCard
            name="Badge"
            tag="atom"
            description="5 variantes de status · tipografia mono uppercase"
          >
            <div className="flex flex-wrap gap-2">
              <SigmaBadge variant="default">DEFAULT</SigmaBadge>
              <SigmaBadge variant="success">ATIVO</SigmaBadge>
              <SigmaBadge variant="error">ERRO</SigmaBadge>
              <SigmaBadge variant="warning">ALERTA</SigmaBadge>
              <SigmaBadge variant="info">INFO</SigmaBadge>
            </div>
          </ComponentCard>

          {/* Input */}
          <ComponentCard
            name="Input"
            tag="atom"
            description="4 estados · glow focus · validação integrada"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
              <div>
                <div className="label-micro mb-2">Padrão</div>
                <SigmaInputDemo state="default" />
              </div>
              <div>
                <div className="label-micro mb-2">Erro</div>
                <SigmaInputDemo state="error" />
              </div>
              <div>
                <div className="label-micro mb-2">Desabilitado</div>
                <SigmaInputDemo state="disabled" />
              </div>
              <div>
                <div className="label-micro mb-2">Com Prefixo</div>
                <div className="relative">
                  <span
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#ff0033] text-xs"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    @
                  </span>
                  <input
                    className="sigma-input"
                    style={{ paddingLeft: "1.75rem" }}
                    placeholder="usuario"
                  />
                </div>
              </div>
            </div>
          </ComponentCard>

          {/* Status Dot */}
          <ComponentCard
            name="StatusDot"
            tag="atom"
            description="Indicadores de estado com pulse animation"
          >
            <div className="flex flex-wrap items-center gap-6">
              {[
                { color: "#22c55e", label: "Online" },
                { color: "#ff0033", label: "Alerta" },
                { color: "#f97316", label: "Pausado" },
                { color: "#525252", label: "Offline" },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-2">
                  <div className="relative flex items-center justify-center w-3 h-3">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ background: s.color }}
                    />
                    <div
                      className="absolute w-3 h-3 rounded-full animate-radar-pulse"
                      style={{ background: s.color, opacity: 0.3 }}
                    />
                  </div>
                  <span className="label-sm" style={{ color: s.color }}>{s.label}</span>
                </div>
              ))}
            </div>
          </ComponentCard>
        </div>
      </motion.section>

      <div className="divider-sweep mb-14" />

      {/* ── MOLÉCULAS ── */}
      <motion.section className="mb-14" {...fadeUp(0.1)}>
        <SectionHeader
          tag="02 · MOLÉCULAS"
          title="Componentes Compostos"
          subtitle="Combinações de átomos que formam padrões recorrentes do dashboard."
        />

        <div className="space-y-4">
          {/* MetricCard */}
          <ComponentCard
            name="MetricCard"
            tag="molecule"
            description="KPI com count-up · sparkline · trend indicator · glow bar"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <MetricCard label="SEGUIDORES" value="48.2K" change="+12%" trend="up" color="#ff0033" />
              <MetricCard label="ALCANCE" value="182K" change="+8%" trend="up" color="#ff6680" />
              <MetricCard label="ENGAJAMENTO" value="4.8%" change="-0.3%" trend="down" color="#ff1a4d" />
              <MetricCard label="POSTS" value="247" change="+23" trend="up" color="#cc0029" />
            </div>
          </ComponentCard>

          {/* ClientCard */}
          <ComponentCard
            name="ClientCard"
            tag="molecule"
            description="Card de cliente com 3D tilt · classification bar · status"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <ClientCard
                name="Clínica Estética"
                status="ativo"
                followers="12.4K"
                engagement="5.2%"
              />
              <ClientCard
                name="Advocacia Silva"
                status="nominal"
                followers="3.8K"
                engagement="3.1%"
              />
              <ClientCard
                name="Tech Startup"
                status="inativo"
                followers="890"
                engagement="1.4%"
              />
            </div>
          </ComponentCard>

          {/* Toast */}
          <ComponentCard
            name="Toast"
            tag="molecule"
            description="5 tipos · som via Web Audio API · auto-dismiss com animação"
          >
            <div className="space-y-2 max-w-sm">
              <ToastPreview type="success" />
              <ToastPreview type="error" />
              <ToastPreview type="info" />
              <ToastPreview type="deploy" />
              <ToastPreview type="milestone" />
            </div>
          </ComponentCard>
        </div>
      </motion.section>

      <div className="divider-sweep mb-14" />

      {/* ── ORGANISMOS ── */}
      <motion.section className="mb-14" {...fadeUp(0.2)}>
        <SectionHeader
          tag="03 · ORGANISMOS"
          title="Estruturas de Layout"
          subtitle="Seções completas da interface — combinam múltiplas moléculas."
        />

        <div className="space-y-4">
          {/* Dashboard Header */}
          <ComponentCard
            name="DashboardHeader"
            tag="organism"
            description="Breadcrumb terminal · waveform · sync indicator · relógio ao vivo"
          >
            <div
              className="flex items-center justify-between px-4 py-3 rounded-lg"
              style={{
                background: "rgba(10,10,10,0.9)",
                border: "1px solid rgba(255,255,255,0.04)",
              }}
            >
              <div
                className="flex items-center gap-1.5 text-xs"
                style={{ fontFamily: "'JetBrains Mono', monospace", color: "#525252" }}
              >
                <span className="text-[#ff0033]">C:\SIGMA\</span>
                <span>dashboard</span>
                <span className="text-[#ff0033]">&gt;</span>
                <span className="animate-cursor-blink text-[#ff0033]">_</span>
              </div>
              <div className="flex items-center gap-4">
                {/* Waveform */}
                <div className="flex items-center gap-[2px] h-3">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-[2px] bg-[#ff0033] rounded-full animate-wave"
                      style={{ height: "12px", animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
                {/* Sync */}
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-sync-pulse" />
                  <span className="label-micro text-[#22c55e]">SYNC</span>
                </div>
              </div>
            </div>
          </ComponentCard>

          {/* Terminal Bar */}
          <ComponentCard
            name="TerminalBar"
            tag="organism"
            description="Barra inferior com status do servidor · log expandível · contador"
          >
            <div
              className="flex items-center justify-between px-4 py-2 rounded"
              style={{
                background: "rgba(5,5,5,0.95)",
                border: "1px solid rgba(255,255,255,0.04)",
              }}
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
                  <span className="label-micro text-[#22c55e]">SERVER ONLINE</span>
                </div>
                <span className="label-micro">247 posts · :3000</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="label-micro text-[#525252]">LOG ↑</span>
              </div>
            </div>
            <div
              className="mt-1 px-4 py-2 rounded"
              style={{
                background: "rgba(5,5,5,0.8)",
                border: "1px solid rgba(255,255,255,0.03)",
              }}
            >
              {[
                { time: "14:23:01", msg: "POST publicado — @cliente_01", type: "success" },
                { time: "14:22:47", msg: "Agendamento criado — 3 posts", type: "info" },
                { time: "14:21:30", msg: "AVISO: Token expira em 2h", type: "warning" },
              ].map((entry) => (
                <div key={entry.time} className="flex items-center gap-3 py-0.5">
                  <span className="label-micro w-14 shrink-0 tabular-nums">{entry.time}</span>
                  <span
                    className="text-[10px]"
                    style={{
                      color:
                        entry.type === "success" ? "#4ade80"
                        : entry.type === "warning" ? "#f97316"
                        : "#525252",
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    {entry.msg}
                  </span>
                </div>
              ))}
            </div>
          </ComponentCard>

          {/* Skeleton */}
          <ComponentCard
            name="Skeleton"
            tag="organism"
            description="Estado de carregamento com shimmer vermelho · 1.8s · variantes"
          >
            <div className="space-y-3">
              {/* Card skeleton */}
              <div className="glass-card p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="skeleton w-8 h-8 rounded-md" />
                  <div className="flex-1 space-y-1.5">
                    <div className="skeleton h-3 w-32 rounded" />
                    <div className="skeleton h-2 w-20 rounded" />
                  </div>
                </div>
                <div className="skeleton h-6 w-24 rounded" />
                <div className="flex gap-1">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div key={i} className="skeleton flex-1 h-4 rounded-sm" />
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="glass-card p-4 space-y-2">
                    <div className="skeleton h-2 w-12 rounded" />
                    <div className="skeleton h-5 w-16 rounded" />
                  </div>
                ))}
              </div>
            </div>
          </ComponentCard>
        </div>
      </motion.section>

      {/* ── INDEX TABLE ── */}
      <motion.section {...fadeUp(0.3)}>
        <SectionHeader
          tag="04 · ÍNDICE"
          title="Catálogo de Componentes"
        />
        <div className="glass-card overflow-hidden">
          <table className="w-full text-xs">
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                {["Componente", "Tipo", "Variantes", "Status"].map((h) => (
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
                { name: "Button", type: "Átomo", variants: "primary, secondary, danger, ghost", status: "stable" },
                { name: "Badge", type: "Átomo", variants: "default, success, error, warning, info", status: "stable" },
                { name: "Input", type: "Átomo", variants: "default, focus, error, disabled", status: "stable" },
                { name: "StatusDot", type: "Átomo", variants: "online, alerta, pausado, offline", status: "stable" },
                { name: "MetricCard", type: "Molécula", variants: "com sparkline + progress ring", status: "stable" },
                { name: "ClientCard", type: "Molécula", variants: "ativo, nominal, inativo", status: "stable" },
                { name: "Toast", type: "Molécula", variants: "success, error, info, deploy, milestone", status: "stable" },
                { name: "DashboardHeader", type: "Organismo", variants: "waveform + breadcrumb + sync", status: "stable" },
                { name: "TerminalBar", type: "Organismo", variants: "expandível + logs", status: "stable" },
                { name: "Skeleton", type: "Organismo", variants: "card, grid, table", status: "stable" },
              ].map((row, i) => (
                <tr
                  key={row.name}
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}
                  className="hover:bg-[rgba(255,0,51,0.02)] transition-colors"
                >
                  <td
                    className="px-4 py-2.5 font-semibold text-[#f0f0f0]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {row.name}
                  </td>
                  <td className="px-4 py-2.5 text-[#525252]">{row.type}</td>
                  <td className="px-4 py-2.5 text-[#525252] max-w-[200px]">{row.variants}</td>
                  <td className="px-4 py-2.5">
                    <SigmaBadge variant="success">STABLE</SigmaBadge>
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
