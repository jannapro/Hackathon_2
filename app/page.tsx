"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/components/providers/AuthProvider";
import {
  Brain, Calendar, BarChart3, Repeat2, CheckCircle2, Zap,
  ArrowRight, Menu, X, TrendingUp, Users, Target, Share2,
} from "lucide-react";

/* ── Static data ─────────────────────────────────────────────────── */
const FEATURES = [
  {
    icon: Brain,
    title: "AI Task Assistant",
    desc: "Chat with your AI assistant to create, organize, and prioritize tasks automatically.",
    color: "#c9a84c",
  },
  {
    icon: Calendar,
    title: "Smart Scheduling",
    desc: "AI-powered scheduling that adapts to your work patterns and deadlines intelligently.",
    color: "#00d4ff",
  },
  {
    icon: BarChart3,
    title: "Productivity Analytics",
    desc: "Deep insights into your work habits with beautiful real-time charts and metrics.",
    color: "#00e896",
  },
  {
    icon: Repeat2,
    title: "Workflow Automation",
    desc: "Set recurring tasks and automated workflows to eliminate repetitive manual work.",
    color: "#a78bfa",
  },
  {
    icon: Target,
    title: "Goal Tracking",
    desc: "Set milestones, track progress, and hit your targets with complete clarity.",
    color: "#fb923c",
  },
  {
    icon: Share2,
    title: "Team Collaboration",
    desc: "Share workflows, assign tasks, and coordinate with your team seamlessly.",
    color: "#f472b6",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Capture Tasks",
    desc: "Add tasks via natural language or chat with your AI assistant to capture everything on your mind instantly.",
    icon: "✍️",
  },
  {
    num: "02",
    title: "Organize with AI",
    desc: "TaskFlow's AI automatically categorizes, prioritizes, and schedules your tasks for maximum efficiency.",
    icon: "🧠",
  },
  {
    num: "03",
    title: "Execute Faster",
    desc: "Work through your day with full clarity. Track progress, hit milestones, and celebrate completions.",
    icon: "⚡",
  },
];

const STATS = [
  { value: "10x", label: "Faster task capture", icon: Zap },
  { value: "85%", label: "Productivity increase", icon: TrendingUp },
  { value: "50K+", label: "Tasks completed", icon: CheckCircle2 },
  { value: "4.9★", label: "Average rating", icon: Users },
];

const PRICING_FEATURES = [
  "Unlimited tasks & projects",
  "AI chat assistant",
  "Smart scheduling",
  "Productivity analytics",
  "Recurring task automation",
  "Priority & tag organization",
];

/* ── Feature card ────────────────────────────────────────────────── */
function FeatureCard({
  Icon,
  title,
  desc,
  color,
}: {
  Icon: React.ElementType;
  title: string;
  desc: string;
  color: string;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: "28px",
        borderRadius: "16px",
        background: hovered ? "rgba(14,14,26,0.9)" : "rgba(14,14,26,0.6)",
        border: `1px solid ${hovered ? color + "44" : "rgba(201,168,76,0.12)"}`,
        backdropFilter: "blur(12px)",
        boxShadow: hovered ? `0 16px 48px rgba(0,0,0,0.3), 0 0 24px ${color}12` : "none",
        transition: "all 0.25s ease",
        cursor: "default",
      }}
    >
      <div
        style={{
          width: "48px",
          height: "48px",
          borderRadius: "12px",
          background: `${color}18`,
          border: `1px solid ${color}30`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "20px",
          transition: "transform 0.25s ease",
          transform: hovered ? "scale(1.1)" : "scale(1)",
        }}
      >
        <Icon size={22} style={{ color }} />
      </div>
      <h3
        style={{
          fontFamily: "var(--font-cinzel), serif",
          fontSize: "15px",
          fontWeight: 700,
          color: "var(--text)",
          marginBottom: "10px",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontFamily: "var(--font-rajdhani), sans-serif",
          fontSize: "14px",
          color: "var(--text2)",
          lineHeight: 1.7,
        }}
      >
        {desc}
      </p>
    </div>
  );
}

/* ── Main landing page ───────────────────────────────────────────── */
export default function LandingPage() {
  const { session, isPending } = useAuth();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!isPending && session?.user) router.replace("/dashboard");
  }, [isPending, session, router]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (isPending || session?.user) return null;

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--text)", overflowX: "hidden" }}>

      {/* ── Animated grid background ── */}
      <div
        style={{
          position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
          backgroundImage: `
            linear-gradient(var(--grid-line) 1px, transparent 1px),
            linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)
          `,
          backgroundSize: "52px 52px",
          animation: "gridDrift 24s linear infinite",
        }}
      />
      {/* ── Aurora glow ── */}
      <div
        style={{
          position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
          background: `
            radial-gradient(ellipse 60% 40% at 50% -10%, var(--aurora-gold) 0%, transparent 60%),
            radial-gradient(ellipse 40% 50% at 100% 30%, var(--aurora-cyan) 0%, transparent 55%),
            radial-gradient(ellipse 35% 45% at 0% 70%, var(--aurora-rose) 0%, transparent 55%)
          `,
          animation: "auroraPulse 12s ease-in-out infinite",
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>

        {/* ════════════ NAVBAR ════════════ */}
        <nav
          style={{
            position: "sticky", top: 0, zIndex: 100,
            padding: "0 32px", height: "64px",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            background: scrolled ? "rgba(3,3,10,0.88)" : "transparent",
            backdropFilter: scrolled ? "blur(20px)" : "none",
            borderBottom: scrolled ? "1px solid rgba(201,168,76,0.12)" : "1px solid transparent",
            transition: "background 0.3s, border-color 0.3s",
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
            <div
              style={{
                width: "36px", height: "36px", borderRadius: "10px",
                background: "linear-gradient(135deg,#8a6010,#c9a84c,#f0d060)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "16px", flexShrink: 0,
                animation: "logoPulse 3.5s ease-in-out infinite",
              }}
            >⚡</div>
            <span
              style={{
                fontFamily: "var(--font-cinzel), serif",
                fontSize: "15px", fontWeight: 700, letterSpacing: "2px",
                background: "linear-gradient(135deg,#c9a84c,#f0d060,#c9a84c)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              }}
            >TaskFlow</span>
          </Link>

          {/* Desktop nav */}
          <div className="landing-nav-desktop" style={{ alignItems: "center", gap: "32px", fontFamily: "var(--font-rajdhani), sans-serif", fontSize: "13px", fontWeight: 500 }}>
            {[["#features","Features"],["#how-it-works","How It Works"],["#pricing","Pricing"]].map(([href, label]) => (
              <a key={href} href={href}
                style={{ color: "var(--text2)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--gold)")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--text2)")}
              >{label}</a>
            ))}
          </div>

          {/* CTA buttons */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Link href="/login"
              style={{
                padding: "8px 18px", borderRadius: "8px",
                border: "1px solid rgba(201,168,76,0.3)", color: "var(--gold)",
                fontFamily: "var(--font-rajdhani), sans-serif", fontSize: "13px",
                fontWeight: 600, textDecoration: "none", letterSpacing: "0.5px",
                transition: "border-color 0.2s, background 0.2s",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor="var(--gold)"; (e.currentTarget as HTMLElement).style.background="rgba(201,168,76,0.08)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor="rgba(201,168,76,0.3)"; (e.currentTarget as HTMLElement).style.background="transparent"; }}
            >Sign In</Link>
            <Link href="/login?mode=signup" className="btn-gold"
              style={{ padding: "8px 18px", borderRadius: "8px", fontSize: "10px", letterSpacing: "1.2px", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "6px" }}
            >Get Started <ArrowRight size={12} /></Link>
            <button onClick={() => setMobileMenuOpen(v => !v)} className="hamburger-btn">
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile menu overlay */}
        {mobileMenuOpen && (
          <div style={{ position: "fixed", inset: 0, zIndex: 99, background: "rgba(3,3,10,0.97)", backdropFilter: "blur(16px)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "36px" }}>
            <button onClick={() => setMobileMenuOpen(false)} style={{ position: "absolute", top: "20px", right: "24px", background: "none", border: "none", color: "var(--text2)", cursor: "pointer" }}>
              <X size={24} />
            </button>
            {[["#features","FEATURES"],["#how-it-works","HOW IT WORKS"],["#pricing","PRICING"]].map(([href, label]) => (
              <a key={href} href={href} onClick={() => setMobileMenuOpen(false)}
                style={{ color: "var(--text)", textDecoration: "none", fontFamily: "var(--font-cinzel), serif", fontSize: "16px", letterSpacing: "3px" }}
              >{label}</a>
            ))}
            <Link href="/login" onClick={() => setMobileMenuOpen(false)} style={{ color: "var(--gold)", textDecoration: "none", fontFamily: "var(--font-cinzel), serif", fontSize: "16px", letterSpacing: "3px" }}>SIGN IN</Link>
            <Link href="/login?mode=signup" onClick={() => setMobileMenuOpen(false)} className="btn-gold" style={{ padding: "14px 36px", borderRadius: "10px", fontSize: "10px", letterSpacing: "2px", textDecoration: "none" }}>
              GET STARTED FREE
            </Link>
          </div>
        )}

        {/* ════════════ HERO ════════════ */}
        <section
          style={{
            minHeight: "calc(100vh - 64px)", display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            padding: "60px 24px 80px", textAlign: "center", position: "relative",
          }}
        >
          {/* Hero glow */}
          <div style={{ position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)", width: "800px", height: "600px", borderRadius: "50%", background: "radial-gradient(ellipse, rgba(201,168,76,0.10) 0%, transparent 70%)", pointerEvents: "none" }} />

          {/* Badge */}
          <div
            className="animate-fade-in"
            style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              padding: "6px 18px", borderRadius: "99px",
              border: "1px solid rgba(201,168,76,0.35)",
              background: "rgba(201,168,76,0.08)",
              marginBottom: "32px",
              fontFamily: "var(--font-rajdhani), sans-serif",
              fontSize: "12px", letterSpacing: "2px", color: "var(--gold)",
            }}
          >
            <Zap size={12} />
            AI-POWERED PRODUCTIVITY PLATFORM
          </div>

          {/* Headline */}
          <h1
            className="animate-card-in"
            style={{
              fontFamily: "var(--font-cinzel), serif",
              fontSize: "clamp(30px, 6vw, 72px)",
              fontWeight: 900, lineHeight: 1.1,
              letterSpacing: "1px", maxWidth: "900px",
              marginBottom: "24px",
            }}
          >
            <span style={{ color: "var(--text)" }}>Command Your Day</span>
            <br />
            <span style={{ background: "linear-gradient(135deg,#c9a84c,#f0d060,#c9a84c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              with AI-Powered
            </span>
            <br />
            <span style={{ color: "var(--text)" }}>Productivity</span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: "var(--font-rajdhani), sans-serif",
              fontSize: "clamp(14px, 2vw, 18px)", color: "var(--text2)",
              maxWidth: "580px", lineHeight: 1.75, marginBottom: "44px",
              animation: "cardIn 0.9s ease forwards",
            }}
          >
            TaskFlow helps you manage tasks, automate planning, track progress, and
            boost productivity with intelligent workflows — all in one elegant platform.
          </p>

          {/* CTA row */}
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center", marginBottom: "80px", animation: "cardIn 1.1s ease forwards" }}>
            <Link href="/login?mode=signup" className="btn-gold"
              style={{ padding: "14px 32px", borderRadius: "10px", fontSize: "10px", letterSpacing: "1.5px", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "8px" }}
            >Get Started Free <ArrowRight size={14} /></Link>
            <Link href="/login"
              style={{
                padding: "14px 32px", borderRadius: "10px",
                border: "1px solid rgba(201,168,76,0.3)", color: "var(--text)",
                fontFamily: "var(--font-rajdhani), sans-serif", fontSize: "14px",
                fontWeight: 600, textDecoration: "none", letterSpacing: "0.5px",
                display: "inline-flex", alignItems: "center", gap: "8px",
                transition: "border-color 0.2s, background 0.2s",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor="var(--gold)"; (e.currentTarget as HTMLElement).style.background="rgba(201,168,76,0.06)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor="rgba(201,168,76,0.3)"; (e.currentTarget as HTMLElement).style.background="transparent"; }}
            >Sign In</Link>
          </div>

          {/* ── Mock Dashboard Preview ── */}
          <div
            style={{
              width: "100%", maxWidth: "960px",
              borderRadius: "20px",
              border: "1px solid rgba(201,168,76,0.18)",
              background: "rgba(10,10,20,0.85)",
              backdropFilter: "blur(20px)",
              overflow: "hidden",
              boxShadow: "0 40px 120px rgba(0,0,0,0.65), 0 0 80px rgba(201,168,76,0.07)",
              animation: "cardIn 1.3s ease forwards",
            }}
          >
            {/* Browser bar */}
            <div style={{ padding: "12px 16px", background: "rgba(6,6,14,0.95)", borderBottom: "1px solid rgba(201,168,76,0.1)", display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#ff5f57" }} />
              <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#febc2e" }} />
              <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#28c840" }} />
              <div style={{ flex: 1, height: "24px", marginLeft: "12px", borderRadius: "6px", background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.1)", display: "flex", alignItems: "center", paddingLeft: "10px", fontSize: "11px", color: "rgba(201,168,76,0.5)", fontFamily: "monospace" }}>
                taskflow.app/dashboard
              </div>
            </div>

            {/* Dashboard content */}
            <div style={{ padding: "20px", display: "flex", gap: "14px", minHeight: "280px" }}>
              {/* Mock sidebar */}
              <div style={{ width: "150px", flexShrink: 0, display: "flex", flexDirection: "column", gap: "3px" }}>
                {["Dashboard", "My Tasks", "AI Agent", "Analytics"].map((item, i) => (
                  <div key={i} style={{ padding: "8px 12px", borderRadius: "8px", fontSize: "12px", fontFamily: "var(--font-rajdhani), sans-serif", background: i === 0 ? "rgba(201,168,76,0.12)" : "transparent", color: i === 0 ? "var(--gold)" : "rgba(168,152,128,0.6)", border: i === 0 ? "1px solid rgba(201,168,76,0.2)" : "1px solid transparent" }}>
                    {item}
                  </div>
                ))}
              </div>

              {/* Main content */}
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "12px" }}>
                {/* Stats */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
                  {[{ label: "Total Tasks", val: "24", color: "#c9a84c" }, { label: "Completed", val: "18", color: "#00e896" }, { label: "Pending", val: "6", color: "#00d4ff" }].map(({ label, val, color }, i) => (
                    <div key={i} style={{ padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,0.03)", border: `1px solid ${color}22` }}>
                      <div style={{ fontSize: "20px", fontWeight: 700, color, fontFamily: "var(--font-cinzel), serif" }}>{val}</div>
                      <div style={{ fontSize: "11px", color: "rgba(168,152,128,0.6)", marginTop: "2px" }}>{label}</div>
                    </div>
                  ))}
                </div>

                {/* Task cards */}
                <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                  {[
                    { title: "Design system audit", tag: "HIGH", done: false, color: "#ff3a5c" },
                    { title: "Q4 roadmap planning", tag: "MED", done: false, color: "#c9a84c" },
                    { title: "API integration docs", tag: "LOW", done: true, color: "#00e896" },
                  ].map(({ title, tag, done, color }, i) => (
                    <div key={i} style={{ padding: "10px 14px", borderRadius: "8px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(201,168,76,0.1)", display: "flex", alignItems: "center", gap: "10px" }}>
                      <div style={{ width: "16px", height: "16px", borderRadius: "50%", border: done ? "none" : "2px solid rgba(201,168,76,0.4)", background: done ? "#00e896" : "transparent", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {done && <span style={{ fontSize: "9px", color: "#000" }}>✓</span>}
                      </div>
                      <span style={{ flex: 1, fontSize: "12px", color: done ? "rgba(168,152,128,0.5)" : "var(--text)", textDecoration: done ? "line-through" : "none", fontFamily: "var(--font-rajdhani), sans-serif" }}>{title}</span>
                      <span style={{ fontSize: "10px", padding: "2px 6px", borderRadius: "4px", background: `${color}18`, color, border: `1px solid ${color}30`, fontFamily: "var(--font-cinzel), serif", letterSpacing: "0.5px" }}>{tag}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI chat panel */}
              <div style={{ width: "190px", flexShrink: 0, borderRadius: "12px", background: "rgba(6,6,14,0.9)", border: "1px solid rgba(201,168,76,0.18)", padding: "14px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <div style={{ fontSize: "10px", color: "var(--gold)", fontFamily: "var(--font-cinzel), serif", letterSpacing: "1.5px" }}>AI ASSISTANT</div>
                {[
                  { msg: "What's my priority today?", isUser: true },
                  { msg: "3 high-priority tasks due this week. Start with the design audit.", isUser: false },
                ].map(({ msg, isUser }, i) => (
                  <div key={i} style={{ padding: "8px 10px", borderRadius: "8px", fontSize: "11px", lineHeight: 1.5, background: isUser ? "rgba(201,168,76,0.1)" : "rgba(255,255,255,0.04)", color: isUser ? "var(--gold)" : "var(--text2)", border: `1px solid ${isUser ? "rgba(201,168,76,0.2)" : "rgba(255,255,255,0.05)"}`, fontFamily: "var(--font-rajdhani), sans-serif" }}>{msg}</div>
                ))}
                <div style={{ display: "flex", alignItems: "center", gap: "4px", marginTop: "auto" }}>
                  <div style={{ flex: 1, height: "28px", borderRadius: "6px", background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.15)" }} />
                  <div style={{ width: "28px", height: "28px", borderRadius: "6px", background: "rgba(201,168,76,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px" }}>⚡</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════ STATS STRIP ════════════ */}
        <section style={{ padding: "52px 24px", borderTop: "1px solid rgba(201,168,76,0.1)", borderBottom: "1px solid rgba(201,168,76,0.1)", background: "rgba(201,168,76,0.025)" }}>
          <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "32px", textAlign: "center" }}>
            {STATS.map(({ value, label }, i) => (
              <div key={i}>
                <div style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, background: "linear-gradient(135deg,#c9a84c,#f0d060)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", lineHeight: 1, marginBottom: "8px" }}>{value}</div>
                <div style={{ fontFamily: "var(--font-rajdhani), sans-serif", fontSize: "14px", color: "var(--text2)", letterSpacing: "0.5px" }}>{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ════════════ FEATURES ════════════ */}
        <section id="features" style={{ padding: "100px 24px" }}>
          <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "64px" }}>
              <div style={{ display: "inline-block", padding: "4px 14px", borderRadius: "99px", border: "1px solid rgba(201,168,76,0.3)", background: "rgba(201,168,76,0.06)", color: "var(--gold)", fontFamily: "var(--font-rajdhani), sans-serif", fontSize: "12px", letterSpacing: "2px", marginBottom: "20px" }}>
                FEATURES
              </div>
              <h2 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "clamp(24px, 4vw, 44px)", fontWeight: 700, color: "var(--text)", marginBottom: "16px", lineHeight: 1.2 }}>
                Everything You Need to{" "}
                <span style={{ background: "linear-gradient(135deg,#c9a84c,#f0d060)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Work Smarter</span>
              </h2>
              <p style={{ fontFamily: "var(--font-rajdhani), sans-serif", fontSize: "16px", color: "var(--text2)", maxWidth: "520px", margin: "0 auto", lineHeight: 1.7 }}>
                A complete productivity suite powered by AI — designed for individuals and teams who demand excellence.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
              {FEATURES.map(({ icon: Icon, title, desc, color }, i) => (
                <FeatureCard key={i} Icon={Icon} title={title} desc={desc} color={color} />
              ))}
            </div>
          </div>
        </section>

        {/* ════════════ HOW IT WORKS ════════════ */}
        <section id="how-it-works" style={{ padding: "100px 24px", background: "rgba(201,168,76,0.025)", borderTop: "1px solid rgba(201,168,76,0.1)", borderBottom: "1px solid rgba(201,168,76,0.1)" }}>
          <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "64px" }}>
              <div style={{ display: "inline-block", padding: "4px 14px", borderRadius: "99px", border: "1px solid rgba(201,168,76,0.3)", background: "rgba(201,168,76,0.06)", color: "var(--gold)", fontFamily: "var(--font-rajdhani), sans-serif", fontSize: "12px", letterSpacing: "2px", marginBottom: "20px" }}>
                HOW IT WORKS
              </div>
              <h2 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "clamp(24px, 4vw, 44px)", fontWeight: 700, color: "var(--text)" }}>
                Simple. Powerful. Intelligent.
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "28px" }}>
              {STEPS.map(({ num, title, desc, icon }, i) => (
                <div key={i}
                  style={{ padding: "36px", borderRadius: "16px", background: "rgba(14,14,26,0.6)", border: "1px solid rgba(201,168,76,0.12)", position: "relative", overflow: "hidden", backdropFilter: "blur(12px)" }}
                >
                  <div style={{ position: "absolute", top: "-10px", right: "-10px", fontSize: "100px", fontFamily: "var(--font-cinzel), serif", fontWeight: 900, color: "rgba(201,168,76,0.05)", lineHeight: 1, pointerEvents: "none", userSelect: "none" }}>{num}</div>
                  <div style={{ fontSize: "36px", marginBottom: "16px" }}>{icon}</div>
                  <div style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "11px", letterSpacing: "3px", color: "var(--gold)", marginBottom: "10px" }}>STEP {num}</div>
                  <h3 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "18px", fontWeight: 700, color: "var(--text)", marginBottom: "12px" }}>{title}</h3>
                  <p style={{ fontFamily: "var(--font-rajdhani), sans-serif", fontSize: "14px", color: "var(--text2)", lineHeight: 1.7 }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════ PRICING / CTA ════════════ */}
        <section id="pricing" style={{ padding: "100px 24px" }}>
          <div style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center" }}>
            <div style={{ display: "inline-block", padding: "4px 14px", borderRadius: "99px", border: "1px solid rgba(201,168,76,0.3)", background: "rgba(201,168,76,0.06)", color: "var(--gold)", fontFamily: "var(--font-rajdhani), sans-serif", fontSize: "12px", letterSpacing: "2px", marginBottom: "20px" }}>
              GET STARTED TODAY
            </div>
            <h2 style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "clamp(28px, 5vw, 52px)", fontWeight: 900, lineHeight: 1.15, color: "var(--text)", marginBottom: "20px" }}>
              Ready to Command
              <br />
              <span style={{ background: "linear-gradient(135deg,#c9a84c,#f0d060,#c9a84c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Your Productivity?</span>
            </h2>
            <p style={{ fontFamily: "var(--font-rajdhani), sans-serif", fontSize: "17px", color: "var(--text2)", lineHeight: 1.7, marginBottom: "48px" }}>
              Join thousands of professionals using TaskFlow to stay focused, organized, and ahead of their goals. Start free — no credit card required.
            </p>

            {/* Pricing card */}
            <div style={{ padding: "44px", borderRadius: "20px", border: "1px solid rgba(201,168,76,0.25)", background: "rgba(14,14,26,0.75)", backdropFilter: "blur(20px)", boxShadow: "0 24px 80px rgba(0,0,0,0.4), 0 0 40px rgba(201,168,76,0.06)", marginBottom: "28px" }}>
              <div style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "13px", letterSpacing: "3px", color: "var(--gold)", marginBottom: "16px" }}>FREE FOREVER</div>
              <div style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "clamp(40px, 7vw, 64px)", fontWeight: 900, background: "linear-gradient(135deg,#c9a84c,#f0d060)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", lineHeight: 1, marginBottom: "8px" }}>$0</div>
              <p style={{ fontFamily: "var(--font-rajdhani), sans-serif", color: "var(--text2)", fontSize: "14px", marginBottom: "32px" }}>Everything you need to get started</p>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "36px", textAlign: "left" }}>
                {PRICING_FEATURES.map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", fontFamily: "var(--font-rajdhani), sans-serif", fontSize: "14px", color: "var(--text)" }}>
                    <CheckCircle2 size={16} style={{ color: "#00e896", flexShrink: 0 }} />
                    {item}
                  </div>
                ))}
              </div>

              <Link href="/login?mode=signup" className="btn-gold"
                style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "16px 48px", borderRadius: "12px", fontSize: "11px", letterSpacing: "1.5px", textDecoration: "none", width: "100%", justifyContent: "center" }}
              >
                Start Free — No Credit Card <ArrowRight size={14} />
              </Link>
            </div>

            <p style={{ fontFamily: "var(--font-rajdhani), sans-serif", fontSize: "13px", color: "var(--text3)" }}>
              Already have an account?{" "}
              <Link href="/login" style={{ color: "var(--gold)", fontWeight: 600, textDecoration: "none" }}>Sign in</Link>
            </p>
          </div>
        </section>

        {/* ════════════ FOOTER ════════════ */}
        <footer style={{ padding: "44px 32px", borderTop: "1px solid rgba(201,168,76,0.12)", background: "rgba(6,6,14,0.8)" }}>
          <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ width: "30px", height: "30px", borderRadius: "8px", background: "linear-gradient(135deg,#8a6010,#c9a84c,#f0d060)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>⚡</div>
              <span style={{ fontFamily: "var(--font-cinzel), serif", fontSize: "13px", fontWeight: 700, letterSpacing: "2px", background: "linear-gradient(135deg,#c9a84c,#f0d060)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>TaskFlow</span>
            </div>
            <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
              {[["#features","Features"],["#how-it-works","How It Works"],["#pricing","Pricing"],["/login","Sign In"]].map(([href, label]) => (
                <a key={label} href={href}
                  style={{ color: "var(--text2)", textDecoration: "none", fontFamily: "var(--font-rajdhani), sans-serif", fontSize: "13px", transition: "color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--gold)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--text2)")}
                >{label}</a>
              ))}
            </div>
            <p style={{ fontFamily: "var(--font-rajdhani), sans-serif", fontSize: "12px", color: "var(--text3)" }}>
              © {new Date().getFullYear()} TaskFlow. All rights reserved.
            </p>
          </div>
        </footer>

      </div>
    </div>
  );
}
