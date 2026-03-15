"use client";

import { motion } from "framer-motion";
import { Terminal, Copy } from "lucide-react";
import { useState } from "react";

/* ── Helpers ── */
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

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <button
      onClick={copy}
      className="p-1 text-[#525252] hover:text-[#ff0033] transition-colors"
      title="Copiar"
    >
      {copied ? (
        <span className="text-[10px] text-[#22c55e] font-mono">OK</span>
      ) : (
        <Copy size={11} />
      )}
    </button>
  );
}

/* ── Color swatch ── */
function ColorSwatch({
  hex,
  name,
  token,
  dominant,
}: {
  hex: string;
  name: string;
  token: string;
  dominant?: boolean;
}) {
  const isLight = parseInt(hex.slice(1), 16) > 0x888888;
  return (
    <div className="group glass-card overflow-hidden">
      <div
        className="w-full h-16 transition-all duration-300 group-hover:h-20"
        style={{
          background: hex,
          boxShadow: dominant ? `0 0 16px ${hex}40` : undefined,
        }}
      />
      <div className="p-3">
        <div className="flex items-center justify-between">
          <div>
            <div
              className="text-[11px] font-semibold text-[#e0e0e0]"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              {name}
            </div>
            <div className="label-micro mt-0.5">{token}</div>
          </div>
          <CopyButton value={hex} />
        </div>
        <div className="label-micro mt-1 text-[#737373]">{hex}</div>
        {dominant && (
          <div className="mt-1.5">
            <span
              className="text-[9px] font-mono px-1.5 py-0.5 rounded"
              style={{
                background: "rgba(255,0,51,0.1)",
                border: "1px solid rgba(255,0,51,0.2)",
                color: "#ff0033",
              }}
            >
              DOMINANTE
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Typography row ── */
function TypeRow({
  token,
  size,
  weight,
  tracking,
  family,
  sample,
  color = "#f0f0f0",
}: {
  token: string;
  size: string;
  weight: string;
  tracking: string;
  family: string;
  sample: string;
  color?: string;
}) {
  return (
    <div
      className="grid grid-cols-[1fr_auto] gap-4 items-center py-4"
      style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}
    >
      <div>
        <div className="label-micro mb-2 text-[#ff0033]">{token}</div>
        <div
          style={{
            fontFamily:
              family === "mono" ? "'JetBrains Mono', monospace" : "Inter, sans-serif",
            fontSize: size,
            fontWeight: weight,
            letterSpacing: tracking,
            color,
            textTransform: token.includes("label") ? "uppercase" : undefined,
          }}
        >
          {sample}
        </div>
      </div>
      <div className="text-right space-y-1 shrink-0">
        <div className="label-micro">{size}</div>
        <div className="label-micro">{weight}</div>
        <div className="label-micro opacity-60">{family}</div>
      </div>
    </div>
  );
}

/* ── Token row ── */
function TokenRow({ token, value, description }: { token: string; value: string; description: string }) {
  return (
    <div
      className="flex items-center justify-between py-2.5"
      style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}
    >
      <div>
        <div
          className="text-[11px] font-mono text-[#a3a3a3] mb-0.5"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          {token}
        </div>
        <div className="label-micro">{description}</div>
      </div>
      <div className="flex items-center gap-2">
        <code
          className="text-[10px] px-2 py-0.5 rounded text-[#ff6680]"
          style={{
            background: "rgba(255,0,51,0.06)",
            border: "1px solid rgba(255,0,51,0.1)",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {value}
        </code>
        <CopyButton value={value} />
      </div>
    </div>
  );
}

/* ── Spacing visual ── */
function SpacingItem({ label, px, rem }: { label: string; px: number; rem: string }) {
  return (
    <div className="flex items-center gap-4 py-2.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
      <div
        className="shrink-0"
        style={{
          width: `${px}px`,
          height: "24px",
          background: "rgba(255,0,51,0.15)",
          border: "1px solid rgba(255,0,51,0.25)",
          borderRadius: "2px",
          minWidth: "4px",
        }}
      />
      <div className="flex items-center gap-4">
        <span className="label-micro text-[#525252] w-6">{label}</span>
        <span className="label-micro text-[#a3a3a3]">{px}px</span>
        <span className="label-micro text-[#525252]">{rem}</span>
      </div>
    </div>
  );
}

/* ── Radius item ── */
function RadiusItem({ label, value, token }: { label: string; value: string; token: string }) {
  const pxVal = parseInt(value);
  return (
    <div className="glass-card p-4 text-center">
      <div
        className="mx-auto mb-3 border"
        style={{
          width: "48px",
          height: "48px",
          borderRadius: value === "9999px" ? "9999px" : value,
          background: "rgba(255,0,51,0.06)",
          border: "1px solid rgba(255,0,51,0.2)",
        }}
      />
      <div className="label-micro text-[#a3a3a3] mb-0.5">{label}</div>
      <div
        className="text-[11px] font-mono text-[#ff6680]"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        {value}
      </div>
      <div className="label-micro mt-1 opacity-40">{token}</div>
    </div>
  );
}

/* ── Page ── */
export default function FoundationsPage() {
  return (
    <div className="p-8 md:p-10 max-w-4xl">

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-8 text-xs text-[#525252]"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}>
        <Terminal size={12} className="text-[#ff0033]" />
        <span>C:\SIGMA\brandbook\foundations&gt;</span>
        <span className="animate-cursor-blink text-[#ff0033]">_</span>
      </div>

      {/* ──────────────────────────────────────────
          01 · CORES
      ────────────────────────────────────────── */}
      <motion.section className="mb-14" {...fadeUp(0)}>
        <SectionHeader
          tag="01 · CORES"
          title="Paleta de Cores"
          subtitle="Sistema monocromático vermelho + neutros dark. Vermelho exclusivo para ação e destaque. Nunca usar gradientes coloridos em bordas."
        />

        {/* Brand scale */}
        <div className="mb-4">
          <div className="label-sm mb-3">Brand — Vermelho Primário</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {[
              { hex: "#fff0f3", name: "50", token: "--brand-50" },
              { hex: "#ffc0cc", name: "200", token: "--brand-200" },
              { hex: "#ff6680", name: "300", token: "--brand-300" },
              { hex: "#ff1a4d", name: "400", token: "--brand-400" },
              { hex: "#ff0033", name: "500", token: "--brand-500", dominant: true },
            ].map((c) => (
              <ColorSwatch key={c.name} {...c} />
            ))}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mt-3">
            {[
              { hex: "#cc0029", name: "600", token: "--brand-600" },
              { hex: "#99001f", name: "700", token: "--brand-700" },
              { hex: "#660014", name: "800", token: "--brand-800" },
              { hex: "#33000a", name: "900", token: "--brand-900" },
              { hex: "#1a0005", name: "950", token: "--brand-950" },
            ].map((c) => (
              <ColorSwatch key={c.name} {...c} />
            ))}
          </div>
        </div>

        {/* Dark scale */}
        <div className="mb-4">
          <div className="label-sm mb-3">Dark Scale — Neutros</div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {[
              { hex: "#f0f0f0", name: "50", token: "--dark-50" },
              { hex: "#d4d4d4", name: "200", token: "--dark-200" },
              { hex: "#a3a3a3", name: "300", token: "--dark-300" },
              { hex: "#525252", name: "500", token: "--dark-500" },
              { hex: "#1a1a1a", name: "700", token: "--dark-700" },
              { hex: "#111111", name: "800", token: "--dark-800" },
            ].map((c) => (
              <ColorSwatch key={c.name} {...c} />
            ))}
          </div>
        </div>

        {/* Status colors */}
        <div>
          <div className="label-sm mb-3">Status</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { hex: "#22c55e", name: "Sucesso", token: "--status-success" },
              { hex: "#ff3333", name: "Erro", token: "--status-error" },
              { hex: "#f97316", name: "Alerta", token: "--status-warning" },
              { hex: "#3b82f6", name: "Info", token: "--status-info" },
            ].map((c) => (
              <ColorSwatch key={c.name} {...c} />
            ))}
          </div>
        </div>

        {/* Regras de uso */}
        <div className="mt-6 glass-card p-5">
          <div className="label-sm mb-4">Regras de Uso</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { rule: "Background base", value: "#050505 + grid circuit rgba(255,0,51,0.025)" },
              { rule: "Cards", value: "rgba(17,17,17,0.95) — gradient 145deg" },
              { rule: "Bordas padrão", value: "rgba(255,255,255,0.04) — nunca hex sólido" },
              { rule: "Bordas hover", value: "rgba(255,0,51,0.15) — vermelho sutil" },
              { rule: "Scrollbar", value: "4px · thumb #1a1a1a · hover #ff0033" },
              { rule: "Seleção de texto", value: "rgba(255,0,51,0.25) + texto branco" },
            ].map((r) => (
              <div key={r.rule} className="py-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                <div className="label-micro text-[#525252] mb-0.5">{r.rule}</div>
                <div className="text-xs text-[#a3a3a3]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  {r.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <div className="divider-sweep mb-14" />

      {/* ──────────────────────────────────────────
          02 · TIPOGRAFIA
      ────────────────────────────────────────── */}
      <motion.section className="mb-14" {...fadeUp(0.1)}>
        <SectionHeader
          tag="02 · TIPOGRAFIA"
          title="Sistema Tipográfico"
          subtitle="Inter para corpo de texto. JetBrains Mono para labels, métricas, títulos e todo código. Números sempre com tabular-nums."
        />

        <div className="glass-card p-5 mb-4">
          <TypeRow
            token="display"
            size="2rem"
            weight="800"
            tracking="-0.02em"
            family="mono"
            sample="SIGMA DESIGN SYSTEM"
          />
          <TypeRow
            token="heading-lg"
            size="1.25rem"
            weight="700"
            tracking="0.04em"
            family="mono"
            sample="Visual Identity Language"
          />
          <TypeRow
            token="heading-sm"
            size="1rem"
            weight="600"
            tracking="0.02em"
            family="sans"
            sample="Sistema de Componentes"
            color="#e0e0e0"
          />
          <TypeRow
            token="body"
            size="0.875rem"
            weight="400"
            tracking="0"
            family="sans"
            sample="Texto de corpo para conteúdo da interface e descrições."
            color="#a3a3a3"
          />
          <TypeRow
            token="label"
            size="0.75rem"
            weight="600"
            tracking="0.1em"
            family="mono"
            sample="SECTION TITLE"
            color="#525252"
          />
          <TypeRow
            token="label-sm"
            size="0.6875rem"
            weight="600"
            tracking="0.08em"
            family="mono"
            sample="MICRO LABEL"
            color="#525252"
          />
          <TypeRow
            token="micro"
            size="0.625rem"
            weight="600"
            tracking="0.12em"
            family="mono"
            sample="METADATA · STATUS"
            color="#525252"
          />
        </div>

        {/* Efeitos tipográficos */}
        <div className="glass-card p-5">
          <div className="label-sm mb-4">Efeitos Tipográficos</div>
          <div className="space-y-4">
            <div>
              <div className="label-micro mb-2">text-gradient</div>
              <div
                className="text-2xl font-black text-gradient"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                SIGMA AGENCY
              </div>
              <code className="text-[10px] text-[#525252]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                background: linear-gradient(135deg, #ff0033, #ff6680)
              </code>
            </div>
            <div className="divider-sweep" />
            <div>
              <div className="label-micro mb-2">neon-red</div>
              <div
                className="text-xl font-bold text-[#ff0033] neon-red"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                OPERACIONAL
              </div>
              <code className="text-[10px] text-[#525252]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                text-shadow: 0 0 4px rgba(255,0,51,0.4), 0 0 12px rgba(255,0,51,0.15)
              </code>
            </div>
            <div className="divider-sweep" />
            <div>
              <div className="label-micro mb-2">neon-green</div>
              <div
                className="text-xl font-bold text-[#22c55e] neon-green"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                ATIVO · ONLINE
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <div className="divider-sweep mb-14" />

      {/* ──────────────────────────────────────────
          03 · ESPAÇAMENTO
      ────────────────────────────────────────── */}
      <motion.section className="mb-14" {...fadeUp(0.15)}>
        <SectionHeader
          tag="03 · ESPAÇAMENTO"
          title="Sistema de Espaçamento"
          subtitle="Base 4px. Escala múltipla para consistência de layout em todo o dashboard."
        />

        <div className="glass-card p-5">
          {[
            { label: "1", px: 4, rem: "0.25rem" },
            { label: "2", px: 8, rem: "0.5rem" },
            { label: "3", px: 12, rem: "0.75rem" },
            { label: "4", px: 16, rem: "1rem" },
            { label: "5", px: 20, rem: "1.25rem" },
            { label: "6", px: 24, rem: "1.5rem" },
            { label: "8", px: 32, rem: "2rem" },
            { label: "10", px: 40, rem: "2.5rem" },
            { label: "12", px: 48, rem: "3rem" },
          ].map((s) => (
            <SpacingItem key={s.label} {...s} />
          ))}
        </div>
      </motion.section>

      <div className="divider-sweep mb-14" />

      {/* ──────────────────────────────────────────
          04 · RADIUS
      ────────────────────────────────────────── */}
      <motion.section className="mb-14" {...fadeUp(0.2)}>
        <SectionHeader
          tag="04 · RADIUS"
          title="Border Radius"
          subtitle="Tokens semânticos por contexto de componente."
        />

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {[
            { label: "Nano", value: "2px", token: "radius-nano" },
            { label: "Control", value: "4px", token: "radius-control" },
            { label: "Input", value: "6px", token: "radius-input" },
            { label: "Card", value: "12px", token: "radius-card" },
            { label: "Modal", value: "16px", token: "radius-modal" },
            { label: "Pill", value: "9999px", token: "radius-pill" },
          ].map((r) => (
            <RadiusItem key={r.label} {...r} />
          ))}
        </div>
      </motion.section>

      <div className="divider-sweep mb-14" />

      {/* ──────────────────────────────────────────
          05 · TOKENS SEMÂNTICOS
      ────────────────────────────────────────── */}
      <motion.section className="mb-14" {...fadeUp(0.25)}>
        <SectionHeader
          tag="05 · TOKENS"
          title="Tokens Semânticos"
          subtitle="Use sempre os tokens semânticos — nunca valores primitivos diretamente no componente."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-card p-5">
            <div className="label-sm mb-3">Superfícies</div>
            <TokenRow token="--surface-base" value="#050505" description="Fundo base do app" />
            <TokenRow token="--surface-elevated" value="#0a0a0a" description="Fundo elevado (sidebar)" />
            <TokenRow token="--surface-card" value="#111111" description="Fundo de cards" />
          </div>

          <div className="glass-card p-5">
            <div className="label-sm mb-3">Bordas</div>
            <TokenRow token="--border-default" value="rgba(255,255,255,0.04)" description="Borda padrão" />
            <TokenRow token="--border-subtle" value="rgba(255,255,255,0.07)" description="Borda mais visível" />
            <TokenRow token="--border-accent" value="rgba(255,0,51,0.15)" description="Borda de destaque" />
            <TokenRow token="--border-hover" value="rgba(255,0,51,0.25)" description="Borda no hover" />
          </div>

          <div className="glass-card p-5">
            <div className="label-sm mb-3">Texto</div>
            <TokenRow token="--text-primary" value="#f0f0f0" description="Texto principal" />
            <TokenRow token="--text-secondary" value="#a3a3a3" description="Texto secundário" />
            <TokenRow token="--text-muted" value="#525252" description="Labels, metadata" />
          </div>

          <div className="glass-card p-5">
            <div className="label-sm mb-3">Ação</div>
            <TokenRow token="--action-primary" value="#ff0033" description="CTA, botão primário" />
            <TokenRow token="--action-hover" value="#ff1a4d" description="Estado hover de ação" />
            <TokenRow token="--status-success" value="#22c55e" description="Sucesso, confirmação" />
            <TokenRow token="--status-error" value="#ff3333" description="Erro, destrutivo" />
          </div>
        </div>
      </motion.section>
    </div>
  );
}
