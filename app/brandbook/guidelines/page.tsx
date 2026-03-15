"use client";

import { motion } from "framer-motion";
import { Terminal, Check, X, AlertTriangle } from "lucide-react";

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

function DoItem({ text, type }: { text: string; type: "do" | "dont" }) {
  return (
    <div
      className="flex items-start gap-3 py-3"
      style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}
    >
      <div
        className="mt-0.5 shrink-0 w-4 h-4 rounded-full flex items-center justify-center"
        style={{
          background: type === "do" ? "rgba(34,197,94,0.1)" : "rgba(255,0,51,0.1)",
          border: `1px solid ${type === "do" ? "rgba(34,197,94,0.3)" : "rgba(255,0,51,0.3)"}`,
        }}
      >
        {type === "do" ? (
          <Check size={9} className="text-[#22c55e]" />
        ) : (
          <X size={9} className="text-[#ff1a4d]" />
        )}
      </div>
      <span className="text-xs text-[#a3a3a3] leading-relaxed">{text}</span>
    </div>
  );
}

function PrinciplePill({ number, title, description }: {
  number: string; title: string; description: string;
}) {
  return (
    <motion.div
      className="glass-card glass-card-hover p-5"
      whileHover={{ x: 2 }}
    >
      <div className="flex items-start gap-4">
        <div
          className="shrink-0 w-8 h-8 rounded-md flex items-center justify-center font-mono font-black text-sm text-[#ff0033]"
          style={{
            background: "rgba(255,0,51,0.06)",
            border: "1px solid rgba(255,0,51,0.12)",
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {number}
        </div>
        <div>
          <div
            className="text-sm font-bold text-[#f0f0f0] mb-1"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {title}
          </div>
          <p className="text-xs text-[#525252] leading-relaxed">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}

function CodeBlock({ code, label }: { code: string; label?: string }) {
  return (
    <div>
      {label && <div className="label-micro mb-2">{label}</div>}
      <div
        className="rounded-md p-4 text-[11px] leading-relaxed overflow-x-auto"
        style={{
          background: "rgba(5,5,5,0.9)",
          border: "1px solid rgba(255,255,255,0.06)",
          fontFamily: "'JetBrains Mono', monospace",
          color: "#a3a3a3",
        }}
        dangerouslySetInnerHTML={{
          __html: code
            .replace(/\/\/.+/g, (m) => `<span style="color:#525252">${m}</span>`)
            .replace(/"([^"]+)"/g, (m) => `<span style="color:#ff6680">${m}</span>`)
            .replace(/\b(const|let|import|from|export|default)\b/g, (m) => `<span style="color:#ff0033;opacity:0.8">${m}</span>`)
            .replace(/\b(--[\w-]+)\b/g, (m) => `<span style="color:#ff6680">${m}</span>`),
        }}
      />
    </div>
  );
}

export default function GuidelinesPage() {
  return (
    <div className="p-8 md:p-10 max-w-4xl">
      {/* Breadcrumb */}
      <div
        className="flex items-center gap-2 mb-8 text-xs text-[#525252]"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        <Terminal size={12} className="text-[#ff0033]" />
        <span>C:\SIGMA\brandbook\guidelines&gt;</span>
        <span className="animate-cursor-blink text-[#ff0033]">_</span>
      </div>

      {/* ──────────────────────────────────────────
          01 · FILOSOFIA
      ────────────────────────────────────────── */}
      <motion.section className="mb-14" {...fadeUp(0)}>
        <SectionHeader
          tag="01 · FILOSOFIA"
          title="Princípios de Design"
          subtitle="6 pilares que guiam cada decisão visual e de interação no dashboard SIGMA."
        />

        <div className="space-y-3">
          <PrinciplePill
            number="P1"
            title="Centro de Comando"
            description="O usuário é um operador em um centro de controle. A interface deve transmitir poder, clareza e domínio — não apenas exibir dados."
          />
          <PrinciplePill
            number="P2"
            title="Feedback Instantâneo"
            description="Toda ação do usuário gera resposta visual + sonora em menos de 100ms. Nenhuma interação passa em silêncio."
          />
          <PrinciplePill
            number="P3"
            title="Nada é Estático"
            description="Tudo respira, pulsa e reage. Waveforms, sync indicators, relógios ao vivo — o dashboard está sempre vivo."
          />
          <PrinciplePill
            number="P4"
            title="Vermelho para Ação"
            description="O vermelho (#ff0033) é reservado exclusivamente para ações primárias e destaques críticos. Verde para sucesso. Cinza para tudo mais."
          />
          <PrinciplePill
            number="P5"
            title="Progressão Visível"
            description="Barras, anéis, contadores animados e scores com cor dinâmica. O usuário sempre sabe exatamente onde está e o que conquistou."
          />
          <PrinciplePill
            number="P6"
            title="Dark Only"
            description="Sem modo claro. O sistema opera exclusivamente em dark — fundo #050505 com vinheta radial. A claridade vem do contraste, não da cor."
          />
        </div>
      </motion.section>

      <div className="divider-sweep mb-14" />

      {/* ──────────────────────────────────────────
          02 · DO'S & DON'TS
      ────────────────────────────────────────── */}
      <motion.section className="mb-14" {...fadeUp(0.1)}>
        <SectionHeader
          tag="02 · DO'S & DON'TS"
          title="Anti-Patterns"
          subtitle="O que fazer e o que nunca fazer com o design system SIGMA."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Cores */}
          <div className="glass-card p-5">
            <div className="label-sm mb-3 text-[#22c55e]">✓ CORRETO — Cores</div>
            <DoItem type="do" text="Use bordas RGBA: rgba(255,255,255,0.04)" />
            <DoItem type="do" text="Use vermelho apenas para ação primária ou destaque" />
            <DoItem type="do" text="Use dark-950 (#050505) como fundo base" />
            <DoItem type="do" text="Mantenha texto principal em #f0f0f0 ou #d4d4d4" />
          </div>
          <div className="glass-card p-5">
            <div className="label-sm mb-3 text-[#ff1a4d]">✗ ERRADO — Cores</div>
            <DoItem type="dont" text="Nunca use bordas hex sólidas (#ff0033) em cards" />
            <DoItem type="dont" text="Nunca use gradientes coloridos em bordas" />
            <DoItem type="dont" text="Nunca use fundo branco ou claro" />
            <DoItem type="dont" text="Nunca use mais de 2 cores de destaque juntas" />
          </div>

          {/* Tipografia */}
          <div className="glass-card p-5">
            <div className="label-sm mb-3 text-[#22c55e]">✓ CORRETO — Tipografia</div>
            <DoItem type="do" text="Use JetBrains Mono para todos os labels e métricas" />
            <DoItem type="do" text="Use uppercase + letter-spacing em labels" />
            <DoItem type="do" text="Use tabular-nums em todos os números" />
            <DoItem type="do" text="Use Inter para texto de corpo e descrições" />
          </div>
          <div className="glass-card p-5">
            <div className="label-sm mb-3 text-[#ff1a4d]">✗ ERRADO — Tipografia</div>
            <DoItem type="dont" text="Nunca misture mais de 2 famílias tipográficas" />
            <DoItem type="dont" text="Nunca use fonte serifada no sistema" />
            <DoItem type="dont" text="Nunca omita uppercase em labels do sistema" />
            <DoItem type="dont" text="Nunca use text-white (#ffffff puro) — use #f0f0f0" />
          </div>

          {/* Animações */}
          <div className="glass-card p-5">
            <div className="label-sm mb-3 text-[#22c55e]">✓ CORRETO — Animações</div>
            <DoItem type="do" text="Anime transform, opacity e filter (GPU)" />
            <DoItem type="do" text="Use cubic-bezier(0.4, 0, 0.2, 1) como base (250ms)" />
            <DoItem type="do" text="Respeite prefers-reduced-motion" />
            <DoItem type="do" text="Toda transição mínima de 0.15s — nunca abrupta" />
          </div>
          <div className="glass-card p-5">
            <div className="label-sm mb-3 text-[#ff1a4d]">✗ ERRADO — Animações</div>
            <DoItem type="dont" text="Nunca anime width, height, top ou left diretamente" />
            <DoItem type="dont" text="Nunca use transições em 0ms — sempre suavize" />
            <DoItem type="dont" text="Nunca sobrecarregue com mais de 3 animações simultâneas" />
            <DoItem type="dont" text="Nunca use efeitos pesados sem will-change ou transform" />
          </div>
        </div>
      </motion.section>

      <div className="divider-sweep mb-14" />

      {/* ──────────────────────────────────────────
          03 · USO DE TOKENS
      ────────────────────────────────────────── */}
      <motion.section className="mb-14" {...fadeUp(0.15)}>
        <SectionHeader
          tag="03 · TOKENS"
          title="Como Usar Tokens"
          subtitle="Sempre use tokens semânticos — nunca valores primitivos no componente."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-card p-5">
            <div className="label-sm mb-4 text-[#22c55e]">✓ CORRETO</div>
            <CodeBlock
              code={`// Importa token semântico
const style = {
  background: "var(--surface-card)",
  border: "1px solid var(--border-default)",
  color: "var(--text-primary)",
}`}
            />
            <div className="flex items-start gap-2 mt-3">
              <Check size={12} className="text-[#22c55e] mt-0.5 shrink-0" />
              <p className="text-xs text-[#525252]">
                Tokens semânticos permitem mudanças globais sem alterar cada componente.
              </p>
            </div>
          </div>

          <div className="glass-card p-5">
            <div className="label-sm mb-4 text-[#ff1a4d]">✗ ERRADO</div>
            <CodeBlock
              code={`// Valor primitivo hard-coded
const style = {
  background: "#111111",   // não!
  border: "1px solid rgba(255,255,255,0.04)", // não!
  color: "#f0f0f0",         // não!
}`}
            />
            <div className="flex items-start gap-2 mt-3">
              <AlertTriangle size={12} className="text-[#f97316] mt-0.5 shrink-0" />
              <p className="text-xs text-[#525252]">
                Valores hard-coded impossibilitam atualizações globais e quebram consistência.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      <div className="divider-sweep mb-14" />

      {/* ──────────────────────────────────────────
          04 · TOM DE VOZ
      ────────────────────────────────────────── */}
      <motion.section className="mb-14" {...fadeUp(0.2)}>
        <SectionHeader
          tag="04 · TOM DE VOZ"
          title="Como a Interface Fala"
          subtitle="O SIGMA fala como um sistema operacional inteligente — direto, técnico, sem paternalismos."
        />

        <div className="space-y-3">
          {[
            {
              context: "Sucesso",
              good: "> Post publicado com sucesso.",
              bad: "Ótimo! Seu post foi publicado! 🎉🎉",
              color: "#22c55e",
            },
            {
              context: "Erro",
              good: "! Falha na conexão com API. Tentativa 1/3.",
              bad: "Ops! Algo deu errado. Por favor, tente novamente.",
              color: "#ff1a4d",
            },
            {
              context: "Confirmação",
              good: "# Campanha agendada — 14/03 às 09:00.",
              bad: "Sua campanha foi agendada com sucesso! Verifique sua caixa de entrada.",
              color: "#a3a3a3",
            },
            {
              context: "Aviso",
              good: "AVISO: Token expira em 2h. Renovar agora.",
              bad: "Lembre-se de renovar seu token para continuar usando o serviço!",
              color: "#f97316",
            },
          ].map((item) => (
            <div key={item.context} className="glass-card overflow-hidden">
              <div
                className="px-4 py-2 flex items-center gap-2"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.04)", background: "rgba(5,5,5,0.5)" }}
              >
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: item.color }} />
                <span className="label-micro" style={{ color: item.color }}>{item.context}</span>
              </div>
              <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="label-micro mb-2 text-[#22c55e]">✓ USE ASSIM</div>
                  <div
                    className="text-xs p-3 rounded"
                    style={{
                      background: "rgba(34,197,94,0.04)",
                      border: "1px solid rgba(34,197,94,0.1)",
                      fontFamily: "'JetBrains Mono', monospace",
                      color: "#a3a3a3",
                    }}
                  >
                    {item.good}
                  </div>
                </div>
                <div>
                  <div className="label-micro mb-2 text-[#ff1a4d]">✗ EVITE</div>
                  <div
                    className="text-xs p-3 rounded"
                    style={{
                      background: "rgba(255,0,51,0.04)",
                      border: "1px solid rgba(255,0,51,0.1)",
                      color: "#525252",
                    }}
                  >
                    {item.bad}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      <div className="divider-sweep mb-14" />

      {/* ──────────────────────────────────────────
          05 · ACESSIBILIDADE
      ────────────────────────────────────────── */}
      <motion.section className="mb-14" {...fadeUp(0.25)}>
        <SectionHeader
          tag="05 · ACESSIBILIDADE"
          title="Standards de Acessibilidade"
          subtitle="SIGMA é poderoso e acessível. Não são objetivos opostos."
        />

        <div className="glass-card p-5">
          {[
            {
              rule: "prefers-reduced-motion",
              detail: "Todas as animações pesadas devem ser desabilitadas via media query",
              status: "obrigatório",
            },
            {
              rule: "Contraste mínimo",
              detail: "Texto principal #f0f0f0 sobre #050505 = ratio 13:1 (passa WCAG AAA)",
              status: "obrigatório",
            },
            {
              rule: "Focus rings",
              detail: "Todos os elementos interativos devem ter focus ring visível (outline: 2px solid #ff0033)",
              status: "obrigatório",
            },
            {
              rule: "aria-label",
              detail: "Botões com apenas ícone devem ter aria-label descritivo",
              status: "obrigatório",
            },
            {
              rule: "Idioma",
              detail: "Toda a UI em Português Brasileiro. Exceções: termos técnicos universais (SCORE, SYNC, LOG)",
              status: "recomendado",
            },
          ].map((item) => (
            <div
              key={item.rule}
              className="flex items-start justify-between gap-4 py-3"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}
            >
              <div>
                <div
                  className="text-xs font-semibold text-[#e0e0e0] mb-0.5"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {item.rule}
                </div>
                <div className="text-xs text-[#525252]">{item.detail}</div>
              </div>
              <span
                className="text-[9px] px-1.5 py-0.5 rounded whitespace-nowrap shrink-0"
                style={{
                  background: item.status === "obrigatório" ? "rgba(255,0,51,0.08)" : "rgba(82,82,82,0.1)",
                  color: item.status === "obrigatório" ? "#ff6680" : "#525252",
                  border: `1px solid ${item.status === "obrigatório" ? "rgba(255,0,51,0.2)" : "rgba(82,82,82,0.2)"}`,
                  fontFamily: "'JetBrains Mono', monospace",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </motion.section>

      <div className="divider-sweep mb-14" />

      {/* ──────────────────────────────────────────
          06 · RECEITA RÁPIDA
      ────────────────────────────────────────── */}
      <motion.section {...fadeUp(0.3)}>
        <SectionHeader
          tag="06 · RECEITA"
          title="Quick Start — Novo Componente"
          subtitle="10 passos para criar qualquer novo componente em conformidade com o design system."
        />

        <div className="glass-card p-5">
          {[
            { step: "01", action: "Container", detail: "glass-card ou glass-card-hover com p-5" },
            { step: "02", action: "Título", detail: "section-title (mono, uppercase, 0.75rem, #525252)" },
            { step: "03", action: "Valores", detail: "metric-value + neon-red / neon-green conforme contexto" },
            { step: "04", action: "Labels", detail: "label-micro (mono, uppercase, 0.625rem)" },
            { step: "05", action: "Entrada", detail: "fadeInUp 0.4s ou stagger-in com delay 50ms por filho" },
            { step: "06", action: "Hover", detail: "Mínimo translateY(-2px) + glow cascade" },
            { step: "07", action: "Interação", detail: "Som via Web Audio + visual + transição spring" },
            { step: "08", action: "Loading", detail: "Skeleton com shimmer vermelho" },
            { step: "09", action: "Sucesso", detail: "Toast success + confetti se relevante" },
            { step: "10", action: "Erro", detail: "Shake + glow vermelho + toast error com som grave" },
          ].map((item) => (
            <div
              key={item.step}
              className="flex items-start gap-4 py-2.5"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}
            >
              <span
                className="shrink-0 w-6 text-center label-micro text-[#ff0033]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {item.step}
              </span>
              <span
                className="shrink-0 w-20 text-xs font-semibold text-[#f0f0f0]"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {item.action}
              </span>
              <span className="text-xs text-[#525252]">{item.detail}</span>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
