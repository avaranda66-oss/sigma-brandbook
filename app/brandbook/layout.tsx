"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  Cpu,
  BookOpen,
  Zap,
  ChevronRight,
  Circle,
  Menu,
  X,
} from "lucide-react";

/* ── Navegação ── */
const NAV_ITEMS = [
  {
    href: "/brandbook",
    label: "Overview",
    icon: Layers,
    tag: "00",
    exact: true,
  },
  {
    href: "/brandbook/foundations",
    label: "Foundations",
    icon: Cpu,
    tag: "01",
  },
  {
    href: "/brandbook/components",
    label: "Components",
    icon: BookOpen,
    tag: "02",
  },
  {
    href: "/brandbook/guidelines",
    label: "Guidelines",
    icon: ChevronRight,
    tag: "03",
  },
  {
    href: "/brandbook/motion",
    label: "Motion",
    icon: Zap,
    tag: "04",
  },
] as const;

/* ── Waveform ── */
function Waveform() {
  return (
    <div className="flex items-center gap-[2px] h-3">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="w-[2px] bg-[#ff0033] rounded-full origin-bottom animate-wave"
          style={{
            height: "12px",
            animationDelay: `${i * 0.15}s`,
            animationDuration: `${0.9 + i * 0.15}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ── Logo Mark ── */
function LogoMark() {
  return (
    <div
      className="relative flex items-center justify-center w-8 h-8 rounded-md border border-[rgba(255,0,51,0.3)] animate-logo-pulse"
      style={{ background: "rgba(255,0,51,0.06)" }}
    >
      <span
        className="text-[#ff0033] font-bold text-sm"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        S
      </span>
      {/* Radar ring */}
      <div
        className="absolute inset-0 rounded-md border border-[rgba(255,0,51,0.4)] animate-radar-pulse"
        aria-hidden="true"
      />
    </div>
  );
}

/* ── NavItem ── */
function NavItem({
  item,
  isActive,
}: {
  item: (typeof NAV_ITEMS)[number];
  isActive: boolean;
}) {
  const Icon = item.icon;

  return (
    <Link href={item.href} className="group relative block">
      <div
        className={`
          relative flex items-center gap-3 px-3 py-2.5 rounded-md
          transition-all duration-250
          ${
            isActive
              ? "text-[#f0f0f0]"
              : "text-[#525252] hover:text-[#a3a3a3]"
          }
        `}
        style={{
          background: isActive ? "rgba(255,0,51,0.06)" : "transparent",
          border: isActive
            ? "1px solid rgba(255,0,51,0.12)"
            : "1px solid transparent",
        }}
      >
        {/* Active indicator line */}
        {isActive && (
          <motion.div
            layoutId="active-nav"
            className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-4 rounded-r-full animate-nav-glow"
            style={{ background: "#ff0033" }}
          />
        )}

        {/* Tag */}
        <span
          className="label-micro w-5 shrink-0"
          style={{ color: isActive ? "rgba(255,0,51,0.6)" : undefined }}
        >
          {item.tag}
        </span>

        {/* Icon */}
        <Icon
          size={13}
          className={`shrink-0 transition-colors duration-200 ${
            isActive ? "text-[#ff0033]" : "text-[#525252] group-hover:text-[#737373]"
          }`}
        />

        {/* Label */}
        <span
          className="text-xs font-medium tracking-wide"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          {item.label}
        </span>

        {/* Hover line */}
        <div
          className="absolute bottom-0 left-0 h-[1px] w-0 group-hover:w-full transition-all duration-300"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,0,51,0.4), transparent)",
          }}
        />
      </div>
    </Link>
  );
}

/* ── Layout Principal ── */
export default function BrandbookLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [time, setTime] = useState("00:00:00");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(
        [
          now.getHours().toString().padStart(2, "0"),
          now.getMinutes().toString().padStart(2, "0"),
          now.getSeconds().toString().padStart(2, "0"),
        ].join(":")
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const isActive = (item: (typeof NAV_ITEMS)[number]) => {
    if ("exact" in item && item.exact) return pathname === item.href;
    return pathname.startsWith(item.href);
  };

  return (
    <div className="flex min-h-screen circuit-grid">
      {/* ── Sidebar Desktop ── */}
      <aside
        className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 z-40"
        style={{
          width: "256px",
          background: "rgba(10,10,10,0.97)",
          borderRight: "1px solid rgba(255,255,255,0.04)",
        }}
      >
        {/* Linha decorativa vertical */}
        <div
          className="absolute right-0 top-0 bottom-0 w-[1px]"
          style={{
            background:
              "linear-gradient(180deg, transparent, rgba(255,0,51,0.15) 30%, rgba(255,0,51,0.15) 70%, transparent)",
          }}
        />

        {/* Header */}
        <div
          className="px-5 py-5 border-b"
          style={{ borderColor: "rgba(255,255,255,0.04)" }}
        >
          <Link href="/brandbook" className="flex items-center gap-3 group">
            <LogoMark />
            <div>
              <div
                className="text-[#f0f0f0] font-bold text-sm leading-none"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                SIGMA
              </div>
              <div className="label-micro mt-1">Design System</div>
            </div>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <NavItem key={item.href} item={item} isActive={isActive(item)} />
          ))}
        </nav>

        {/* Footer */}
        <div
          className="px-5 py-4 border-t"
          style={{ borderColor: "rgba(255,255,255,0.04)" }}
        >
          {/* Status row */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div
                className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-sync-pulse"
              />
              <span className="label-micro" style={{ color: "#22c55e" }}>
                LIVE
              </span>
            </div>
            <Waveform />
          </div>

          {/* Clock */}
          <div
            className="font-mono text-xs text-[#525252] tabular-nums"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            {time}
          </div>

          {/* Version tag */}
          <div className="mt-2 flex items-center gap-1.5">
            <Circle size={5} className="text-[#525252] fill-current" />
            <span className="label-micro">v1.0 · SIGMA DS</span>
          </div>
        </div>

        {/* HUD corner tags */}
        <div className="absolute top-2 right-3">
          <span className="label-micro opacity-30">◇</span>
        </div>
        <div className="absolute bottom-2 right-3">
          <span className="label-micro opacity-30">◇</span>
        </div>
      </aside>

      {/* ── Mobile Header ── */}
      <header
        className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3"
        style={{
          background: "rgba(10,10,10,0.97)",
          borderBottom: "1px solid rgba(255,255,255,0.04)",
        }}
      >
        <Link href="/brandbook" className="flex items-center gap-2">
          <LogoMark />
          <span
            className="text-[#f0f0f0] font-bold text-sm"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            SIGMA DS
          </span>
        </Link>
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="text-[#525252] hover:text-[#f0f0f0] transition-colors p-1"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.25 }}
            className="md:hidden fixed inset-y-0 left-0 z-40 w-64 flex flex-col"
            style={{
              background: "rgba(10,10,10,0.99)",
              borderRight: "1px solid rgba(255,255,255,0.06)",
              paddingTop: "56px",
            }}
          >
            <nav className="flex-1 px-3 py-4 space-y-1">
              {NAV_ITEMS.map((item) => (
                <div
                  key={item.href}
                  onClick={() => setMobileOpen(false)}
                >
                  <NavItem item={item} isActive={isActive(item)} />
                </div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Main Content ── */}
      <main
        className="flex-1 min-h-screen md:pl-64"
        style={{ paddingTop: "0" }}
      >
        <div className="md:pt-0 pt-14">
          {children}
        </div>
      </main>
    </div>
  );
}
