import { motion, useScroll, useSpring, useTransform, AnimatePresence, useInView } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import {
  Brain, Eye, Cpu, Bot, Fingerprint, Boxes, Zap, PlayCircle, ArrowRight,
  Heart, Hand, Sparkles, ChevronRight, Twitter, Github, Linkedin, Youtube,
  Rocket, Shield, Radio, Activity, Atom, CircuitBoard, Send,
} from "lucide-react";
import cyborgHero from "@/assets/cyborg-hero.jpg";
import cyborgFull from "@/assets/cyborg-full.jpg";

/* ────────────────────────────── Background FX ─────────────────────────── */

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function ParticleField() {
  const rand = mulberry32(1337);
  const particles = Array.from({ length: 42 }, (_, i) => ({
    id: i,
    x: rand() * 100,
    y: rand() * 100,
    size: rand() * 2 + 0.5,
    duration: rand() * 10 + 12,
    delay: rand() * 8,
  }));
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-neon-cyan"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            boxShadow: `0 0 ${p.size * 6}px currentColor`,
          }}
          animate={{ y: [0, -40, 0], opacity: [0.15, 0.9, 0.15] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function NeuralNetwork() {
  const rand = mulberry32(2024);
  const nodes = Array.from({ length: 14 }, (_, i) => ({
    id: i,
    x: 5 + rand() * 90,
    y: 5 + rand() * 90,
  }));
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <linearGradient id="ln" x1="0" x2="1">
          <stop offset="0%" stopColor="oklch(0.88 0.16 210)" stopOpacity="0.7" />
          <stop offset="100%" stopColor="oklch(0.55 0.28 300)" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      {nodes.map((n, i) =>
        nodes.slice(i + 1, i + 3).map((m, j) => (
          <motion.line
            key={`${i}-${j}`}
            x1={n.x} y1={n.y} x2={m.x} y2={m.y}
            stroke="url(#ln)" strokeWidth="0.15" vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0, 0.7, 0.3] }}
            transition={{ duration: 3, delay: (i + j) * 0.15, repeat: Infinity, repeatDelay: 6 }}
          />
        )),
      )}
      {nodes.map((n) => (
        <motion.circle key={`n-${n.id}`} cx={n.x} cy={n.y} r="0.6"
          fill="oklch(0.88 0.16 210)"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 3, delay: n.id * 0.2, repeat: Infinity }} />
      ))}
    </svg>
  );
}

function CursorSpotlight() {
  const [pos, setPos] = useState({ x: -400, y: -400 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] hidden md:block"
      style={{
        background: `radial-gradient(600px circle at ${pos.x}px ${pos.y}px, oklch(0.88 0.16 210 / 0.09), transparent 60%)`,
        transition: "background 0.1s ease-out",
      }}
    />
  );
}

/* ────────────────────────────── Nav ─────────────────────────── */

const NAV = [
  { label: "Home", href: "#home" },
  { label: "Arenas", href: "#technology" },
  { label: "Exhibits", href: "#features" },
  { label: "Timeline", href: "#future" },
  { label: "Voices", href: "#about" },
  { label: "Register", href: "#contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "backdrop-blur-2xl bg-background/70 border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="#home" className="group flex items-center gap-2.5">
          <span className="relative grid h-9 w-9 place-items-center rounded-xl gradient-border animate-gradient">
            <Sparkles className="h-4 w-4 text-neon-cyan" />
          </span>
          <span className="font-display text-base sm:text-lg font-semibold tracking-[0.2em]">
            TECH<span className="text-cyan-glow">FEST</span><span className="ml-1.5 hidden sm:inline text-[10px] font-mono tracking-[0.3em] text-muted-foreground">IITB · 2026</span>
          </span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="group relative rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {n.label}
              <span className="absolute inset-x-3 -bottom-0.5 h-px scale-x-0 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-green transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <MagneticButton>
            <a href="#contact" className="hidden md:inline-flex items-center gap-2 rounded-full glass-strong glow-cyan px-5 py-2.5 text-sm font-medium">
              Enter The Fest <ArrowRight className="h-4 w-4" />
            </a>
          </MagneticButton>
          <button
            aria-label="Open menu"
            className="grid h-10 w-10 place-items-center rounded-lg glass lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <div className="flex flex-col gap-1.5">
              <span className={`h-px w-5 bg-foreground transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`h-px w-5 bg-foreground transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`h-px w-5 bg-foreground transition-transform ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </div>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-background/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {NAV.map((n) => (
                <a key={n.href} href={n.href} onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-white/5 hover:text-foreground">
                  {n.label}
                </a>
              ))}
              <a href="#contact" className="mt-2 inline-flex items-center justify-center gap-2 rounded-full glass-strong glow-cyan px-5 py-3 text-sm font-medium">
                Enter The Fest <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

/* ────────────────────────────── Buttons ─────────────────────────── */

function MagneticButton({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ x: 0, y: 0 });
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        setT({ x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.25 });
      }}
      onMouseLeave={() => setT({ x: 0, y: 0 })}
      style={{ transform: `translate(${t.x}px, ${t.y}px)`, transition: "transform 0.25s cubic-bezier(0.3,1.6,0.5,1)" }}
      className="inline-block"
    >
      {children}
    </div>
  );
}

/* ────────────────────────────── Hero ─────────────────────────── */

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative min-h-screen w-full overflow-hidden pt-32 lg:pt-40">
      <div className="absolute inset-0 grid-lines opacity-[0.35]" />
      {/* CRT scanline + fine grid overlay (HUD Command Deck) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.06] mix-blend-screen"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(rgba(0,0,0,0) 50%, rgba(0,0,0,0.35) 50%)",
          backgroundSize: "42px 42px, 42px 42px, 100% 3px",
        }}
      />
      <NeuralNetwork />
      <ParticleField />
      {/* orbs */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-neon-purple/30 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/3 right-1/4 h-[28rem] w-[28rem] rounded-full bg-neon-cyan/20 blur-[130px]" />

      {/* Top HUD command strip */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="relative z-10 mx-auto mb-8 flex max-w-7xl items-end justify-between gap-4 px-6 lg:px-10"
      >
        <div className="flex-1 max-w-[22rem]">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-cyan opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-cyan" />
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-neon-cyan">Neural Link Active</span>
          </div>
          <div className="mt-1.5 h-px w-full bg-gradient-to-r from-neon-cyan/70 via-neon-cyan/20 to-transparent" />
        </div>
        <div className="hidden sm:block text-right font-mono leading-tight">
          <div className="text-[8px] uppercase tracking-[0.3em] text-muted-foreground">Node · MUM-B-26</div>
          <LiveClock className="text-[11px] text-foreground/80" />
        </div>
      </motion.div>

      <motion.div style={{ y, opacity }} className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-24 lg:grid-cols-[1.05fr_1fr] lg:px-10">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium tracking-wider text-neon-cyan"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-green opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-green" />
            </span>
            SIGNAL LIVE · TECHFEST OS v20.26
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-display text-[clamp(2.5rem,7vw,5.75rem)] font-semibold leading-[0.95] tracking-tight"
          >
            <span className="italic">Asia&apos;s Largest</span> <span className="text-gradient animate-gradient">Science &amp; Tech Fest.</span>
            <br />
            Now <span className="text-cyan-glow italic">Half-Human.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Three days. One campus. Fifty thousand minds jacked into the future — robotics arenas,
            neural hackathons, lectures from Nobel laureates, and a cyborg exhibit unlike anything on Earth.
            Welcome to <span className="text-foreground/90">Techfest, IIT Bombay</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <a href="#technology" className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple px-7 py-3.5 text-sm font-semibold text-background glow-cyan">
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                {/* HUD micro corners */}
                <span className="pointer-events-none absolute left-1 top-1 h-1 w-1 bg-background/60" />
                <span className="pointer-events-none absolute right-1 bottom-1 h-1 w-1 bg-background/60" />
                Explore Arenas <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </MagneticButton>
            <MagneticButton>
              <a href="#future" className="group inline-flex items-center gap-2 rounded-full glass px-6 py-3.5 text-sm font-medium hover:border-neon-cyan/50">
                <PlayCircle className="h-5 w-5 text-neon-cyan" /> Watch Aftermovie
              </a>
            </MagneticButton>
          </motion.div>

          {/* meta strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-14 grid max-w-lg grid-cols-3 gap-4 border-y border-white/10 py-6 font-mono text-[11px] uppercase tracking-widest text-muted-foreground"
          >
            <div><div className="text-neon-cyan text-lg font-semibold font-display">Dec 26–28</div>Powai Campus</div>
            <div className="border-x border-white/5 px-3"><div className="text-neon-green text-lg font-semibold font-display">150+</div>Events</div>
            <div className="text-right"><div className="text-neon-purple text-lg font-semibold font-display">₹90L</div>Prize Pool</div>
          </motion.div>

          {/* Ornamental divider */}
          <div className="mt-6 flex max-w-lg items-center gap-3 opacity-60">
            <span className="h-px flex-1 bg-white/20" />
            <span className="font-mono text-[9px] uppercase tracking-[0.5em] text-muted-foreground">Est · 1998 · IIT Bombay</span>
            <span className="h-px flex-1 bg-white/20" />
          </div>
        </div>

        {/* Cyborg */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="relative mx-auto aspect-[4/5] w-full max-w-md lg:max-w-xl"
        >
          <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-neon-cyan/25 via-neon-purple/25 to-neon-green/10 blur-3xl" />
          <div className="relative h-full w-full overflow-hidden rounded-[2rem] gradient-border">
            <img
              src={cyborgHero}
              alt="Techfest IIT Bombay cyborg mascot with glowing neural circuits"
              width={1280}
              height={1600}
              className="h-full w-full object-cover contrast-[1.15] saturate-[1.1]"
            />
            {/* Cinematic vignettes */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/70 via-transparent to-transparent" />
            {/* Corner brackets */}
            <div className="pointer-events-none absolute left-3 top-3 h-6 w-6 border-l-2 border-t-2 border-neon-cyan/70" />
            <div className="pointer-events-none absolute right-3 top-3 h-6 w-6 border-r-2 border-t-2 border-neon-cyan/70" />
            <div className="pointer-events-none absolute left-3 bottom-3 h-6 w-6 border-l-2 border-b-2 border-neon-purple/70" />
            <div className="pointer-events-none absolute right-3 bottom-3 h-6 w-6 border-r-2 border-b-2 border-neon-purple/70" />
            {/* scan */}
            <div className="pointer-events-none absolute inset-x-0 h-24 animate-scan bg-gradient-to-b from-transparent via-neon-cyan/25 to-transparent" />
            {/* HUD */}
            <FloatingHud />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function LiveClock({ className = "" }: { className?: string }) {
  const [t, setT] = React.useState<string>("--:--:--");
  React.useEffect(() => {
    const tick = () => setT(new Date().toISOString().slice(11, 19));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <div className={className} suppressHydrationWarning>{t} UTC</div>;
}

function FloatingHud() {
  return (
    <>
      {/* SYSTEM_CORE — top right, left cyan bar */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-4 top-8 rounded-md border-l-2 border-neon-cyan/70 bg-background/50 p-2.5 backdrop-blur-md"
      >
        <div className="font-mono text-[8px] uppercase tracking-[0.3em] text-neon-cyan/80">System_Core</div>
        <div className="mt-0.5 text-xs font-bold tracking-tight text-foreground">OPTIMIZED</div>
      </motion.div>

      {/* Footfall — top left */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-4 top-24 max-w-[9.5rem] rounded-xl glass-strong p-3 text-[10px] font-mono uppercase tracking-widest"
      >
        <div className="mb-1 text-neon-cyan">Footfall Sync</div>
        <div className="text-2xl font-display text-foreground">1.7M</div>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
          <motion.div initial={{ width: 0 }} animate={{ width: "94%" }} transition={{ duration: 2 }} className="h-full bg-gradient-to-r from-neon-cyan to-neon-green" />
        </div>
      </motion.div>

      {/* BIOMETRICS — mid left, right purple bar */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="absolute left-4 bottom-32 rounded-md border-r-2 border-neon-purple/70 bg-background/50 p-2.5 backdrop-blur-md"
      >
        <div className="font-mono text-[8px] uppercase tracking-[0.3em] text-neon-purple">Biometrics</div>
        <div className="mt-0.5 text-xs font-bold italic tracking-tight text-foreground">ENCRYPTED</div>
      </motion.div>

      {/* Countdown */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-24 right-4 rounded-xl glass-strong p-3 text-[10px] font-mono uppercase tracking-widest"
      >
        <div className="text-neon-green mb-1">Countdown</div>
        <div className="text-2xl font-display">42<span className="text-sm text-muted-foreground">d</span></div>
      </motion.div>

      {/* Uplink pill */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute right-6 top-40 flex items-center gap-2 rounded-full glass-strong px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest text-neon-purple"
      >
        <Activity className="h-3 w-3" /> Uplink · IITB
      </motion.div>
    </>
  );
}

/* ────────────────────────────── Section header ─────────────────────────── */

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-neon-cyan">
      <span className="h-1 w-1 rounded-full bg-neon-cyan" />
      {children}
    </div>
  );
}

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  };
}

/* ────────────────────────────── Technology ─────────────────────────── */

const TECHS = [
  { icon: Bot, name: "Robowars", desc: "15kg titans tear through the steel arena. India's fiercest combat robotics championship, now with AI co-pilots.", tint: "cyan" },
  { icon: Brain, name: "International Hackathon", desc: "36 hours. Neural interfaces, LLM agents, quantum SDKs. Build the impossible with teams flown in from four continents.", tint: "purple" },
  { icon: Atom, name: "Nobel Lectures", desc: "Laureates in physics, chemistry and physiology take the Convocation Hall stage to decode the frontier — live and unfiltered.", tint: "green" },
  { icon: Rocket, name: "Aerothon", desc: "Autonomous UAV grand prix over Powai Lake. Vision-guided drones race, deliver payloads, and dogfight in mixed-reality airspace.", tint: "cyan" },
  { icon: CircuitBoard, name: "Cyborg Expo", desc: "A working exhibit of exoskeletons, bionic limbs, and BCI headsets you can wear. Try tomorrow's body on for size.", tint: "purple" },
  { icon: Sparkles, name: "Fest Nights", desc: "Laser-mapped main stage, drone swarms, EDM headliners and a full-campus light show. The city plugs in after dark.", tint: "green" },
];

function Technology() {
  return (
    <section id="technology" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div {...fadeUp()} className="mb-12 sm:mb-16 max-w-2xl">
          <SectionEyebrow>Arenas · 01</SectionEyebrow>
          <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Six arenas. <span className="text-gradient">One rewired campus.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            From combat robotics to Nobel keynotes — every square metre of IIT Bombay becomes a stage for the post-human curious.
          </p>
        </motion.div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TECHS.map((t, i) => (
            <motion.div key={t.name} {...fadeUp(i * 0.05)} className="group relative overflow-hidden rounded-2xl glass p-6 transition-all duration-500 hover:-translate-y-2 hover:border-neon-cyan/50">
              <div className={`absolute -right-16 -top-16 h-40 w-40 rounded-full blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-70 ${
                t.tint === "cyan" ? "bg-neon-cyan/40" : t.tint === "purple" ? "bg-neon-purple/40" : "bg-neon-green/30"
              }`} />
              <div className="relative">
                <div className={`mb-5 inline-grid h-12 w-12 place-items-center rounded-xl glass-strong ${
                  t.tint === "cyan" ? "text-neon-cyan" : t.tint === "purple" ? "text-neon-purple" : "text-neon-green"
                }`}>
                  <t.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 font-display text-xl font-semibold">{t.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
                <div className="mt-5 flex items-center gap-1 text-xs font-medium text-neon-cyan opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  Read spec <ChevronRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────── Interactive Cyborg ─────────────────────────── */

const HOTSPOTS = [
  { id: "brain", x: "50%", y: "10%", icon: Brain, title: "BCI Headset", desc: "Live at the Cyborg Expo — a 1024-channel EEG mesh that lets visitors steer a drone with pure attention." },
  { id: "eyes", x: "50%", y: "15%", icon: Eye, title: "AR Ocular Guide", desc: "Point your phone at any node on campus. Waypoints, event timings and speaker bios overlay in real time.", offset: "translate-y-6" },
  { id: "heart", x: "50%", y: "32%", icon: Heart, title: "Powai Core", desc: "The beating heart of the fest — Convocation Hall keynotes streamed live to 500,000 remote viewers." },
  { id: "arm", x: "72%", y: "48%", icon: Hand, title: "Bionic Arm Demo", desc: "Try on a myoelectric prosthetic. Lift 40 kg, pour tea, and feel haptic feedback finer than fingertips." },
];

function InteractiveCyborg() {
  const [active, setActive] = useState<string | null>("heart");
  const spot = HOTSPOTS.find((h) => h.id === active);
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div {...fadeUp()} className="mb-12 sm:mb-16 max-w-2xl">
          <SectionEyebrow>Cyborg Expo · 02</SectionEyebrow>
          <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Meet the <span className="text-gradient">Techfest mascot.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Tap any node to inspect the augmentations on display at the Cyborg Expo — from cortex to fingertip.
          </p>
        </motion.div>

        <div className="relative grid gap-10 lg:grid-cols-[1fr_1.1fr_1fr] lg:items-center">
          {/* Left specs */}
          <motion.div {...fadeUp(0.1)} className="hidden space-y-4 lg:block">
            {HOTSPOTS.slice(0, 2).map((h) => (
              <button
                key={h.id}
                onMouseEnter={() => setActive(h.id)}
                className={`group w-full rounded-xl border p-4 text-left transition-all ${
                  active === h.id ? "border-neon-cyan/60 glow-cyan" : "border-white/10 hover:border-white/30"
                }`}
              >
                <div className="flex items-center gap-3">
                  <h.icon className="h-5 w-5 text-neon-cyan" />
                  <div className="font-display text-sm font-semibold">{h.title}</div>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{h.desc}</p>
              </button>
            ))}
          </motion.div>

          {/* Cyborg */}
          <motion.div {...fadeUp(0.15)} className="relative mx-auto aspect-[3/5] w-full max-w-md">
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-b from-neon-cyan/10 via-transparent to-neon-purple/20 blur-2xl" />
            <div className="relative h-full w-full overflow-hidden rounded-[2rem] gradient-border">
              <img src={cyborgFull} alt="Full body cyborg" width={912} height={1408} loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/10 to-background/30" />
              {HOTSPOTS.map((h) => (
                <button
                  key={h.id}
                  onMouseEnter={() => setActive(h.id)}
                  onClick={() => setActive(h.id)}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: h.x, top: h.y }}
                  aria-label={h.title}
                >
                  <span className="relative flex h-4 w-4">
                    <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-neon-cyan" />
                    <span className={`relative inline-flex h-4 w-4 rounded-full border-2 border-neon-cyan bg-background ${active === h.id ? "bg-neon-cyan" : ""}`} />
                  </span>
                </button>
              ))}
              <AnimatePresence mode="wait">
                {spot && (
                  <motion.div
                    key={spot.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-x-4 bottom-4 rounded-xl glass-strong p-4 lg:hidden"
                  >
                    <div className="flex items-center gap-2 text-neon-cyan">
                      <spot.icon className="h-4 w-4" />
                      <div className="font-display text-sm font-semibold">{spot.title}</div>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{spot.desc}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Right specs */}
          <motion.div {...fadeUp(0.2)} className="hidden space-y-4 lg:block">
            {HOTSPOTS.slice(2).map((h) => (
              <button
                key={h.id}
                onMouseEnter={() => setActive(h.id)}
                className={`group w-full rounded-xl border p-4 text-left transition-all ${
                  active === h.id ? "border-neon-cyan/60 glow-cyan" : "border-white/10 hover:border-white/30"
                }`}
              >
                <div className="flex items-center gap-3">
                  <h.icon className="h-5 w-5 text-neon-cyan" />
                  <div className="font-display text-sm font-semibold">{h.title}</div>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{h.desc}</p>
              </button>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────── Timeline ─────────────────────────── */

const TIMELINE = [
  { year: "1998", title: "Genesis", desc: "A handful of IIT Bombay students throw the first Techfest — 2,000 attendees, one auditorium, boundless ambition.", icon: Sparkles },
  { year: "2008", title: "Going Global", desc: "International delegations arrive. Techfest becomes Asia's largest college science & tech festival.", icon: Cpu },
  { year: "2019", title: "Robowars Era", desc: "The steel arena hits 100M+ online views. Combat robotics becomes the fest's signature spectacle.", icon: Bot },
  { year: "2035", title: "Neural Hackathon", desc: "First on-campus brain-computer interface hack. Contestants control robots with thought alone.", icon: CircuitBoard },
  { year: "2026", title: "The Cyborg Edition", desc: "You are here. Human and machine share the same stage — and, for one weekend, the same body.", icon: Radio },
];

function Timeline() {
  return (
    <section id="future" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <motion.div {...fadeUp()} className="mb-12 sm:mb-16 max-w-2xl">
          <SectionEyebrow>Evolution · 03</SectionEyebrow>
          <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Three decades of <span className="text-gradient">rewiring what a fest can be.</span>
          </h2>
        </motion.div>
        <div className="relative">
          <div className="absolute left-6 top-2 h-full w-px bg-gradient-to-b from-neon-cyan via-neon-purple to-neon-green md:left-1/2" />
          <div className="space-y-14">
            {TIMELINE.map((t, i) => (
              <TimelineItem key={t.title} item={t} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ item, index }: { item: typeof TIMELINE[number]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isRight = index % 2 === 1;
  return (
    <div ref={ref} className={`relative flex flex-col gap-4 pl-16 md:grid md:grid-cols-2 md:gap-10 md:pl-0 ${isRight ? "md:[&>*:first-child]:col-start-2" : ""}`}>
      <motion.div
        initial={{ opacity: 0, x: isRight ? 40 : -40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={`rounded-2xl glass p-6 ${isRight ? "md:col-start-2" : "md:text-right"}`}
      >
        <div className="mb-2 font-mono text-xs tracking-widest text-neon-cyan">{item.year}</div>
        <h3 className="mb-2 font-display text-2xl font-semibold">{item.title}</h3>
        <p className="text-sm text-muted-foreground">{item.desc}</p>
      </motion.div>
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="absolute left-0 top-6 grid h-12 w-12 place-items-center rounded-full glass-strong glow-cyan md:left-1/2 md:-translate-x-1/2"
      >
        <item.icon className="h-5 w-5 text-neon-cyan" />
      </motion.div>
    </div>
  );
}

/* ────────────────────────────── Stats ─────────────────────────── */

const STATS = [
  { value: 175, suffix: "K+", label: "Campus Footfall", decimals: 0 },
  { value: 90, suffix: "L", label: "Prize Pool (INR)", decimals: 0 },
  { value: 600, suffix: "+", label: "Colleges Represented", decimals: 0 },
  { value: 42, suffix: "", label: "Countries", decimals: 0 },
];

function Counter({ target, decimals }: { target: number; decimals: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const dur = 1800;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);
  return <span ref={ref}>{n.toFixed(decimals)}</span>;
}

function Stats() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl gradient-border p-10 md:p-14">
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-neon-purple/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-neon-cyan/25 blur-3xl" />
          <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <motion.div key={s.label} {...fadeUp(i * 0.08)} className="text-center sm:text-left">
                <div className="font-display text-5xl font-semibold text-cyan-glow">
                  <Counter target={s.value} decimals={s.decimals} />
                  <span className="text-3xl text-neon-purple">{s.suffix}</span>
                </div>
                <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────── Testimonials ─────────────────────────── */

const VOICES = [
  {
    name: "Dr. Aarav Menon",
    role: "Robotics Lead, Techfest 2086",
    quote: "Robowars this year wasn't just heavier bots — it was autonomous targeting, adaptive armour, and a crowd that stayed on their feet for 90 straight minutes.",
    gradient: "from-neon-cyan to-neon-purple",
  },
  {
    name: "Ishita Rao",
    role: "Winner, International Hackathon 2085",
    quote: "36 hours, three timezones, and a BCI SDK we'd never touched. We shipped a working thought-to-speech demo by sunrise. Techfest is the only place that happens.",
    gradient: "from-neon-purple to-neon-green",
  },
  {
    name: "Prof. Léa Fontaine",
    role: "Nobel Laureate · Physics 2081",
    quote: "I've keynoted Davos and CES. Neither had the raw curiosity of a Convocation Hall packed with 3,000 undergraduates at 11 pm asking better questions than my postdocs.",
    gradient: "from-neon-green to-neon-cyan",
  },
];

function Testimonials() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div {...fadeUp()} className="mb-12 sm:mb-16 max-w-2xl">
          <SectionEyebrow>Field Reports · 04</SectionEyebrow>
          <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Voices from <span className="text-gradient">past editions.</span>
          </h2>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-3">
          {VOICES.map((v, i) => (
            <motion.figure
              key={v.name}
              {...fadeUp(i * 0.1)}
              className="group relative flex flex-col rounded-2xl glass p-7 transition-all hover:-translate-y-1"
            >
              <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-neon-cyan to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <blockquote className="text-sm leading-relaxed text-foreground/90">"{v.quote}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-4 border-t border-white/10 pt-5">
                <div className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br ${v.gradient} font-display text-sm font-semibold text-background`}>
                  {v.name.split(" ").map((n) => n[0]).join("")}
                  <span className="absolute inset-0 rounded-full blur-md opacity-60 bg-gradient-to-br from-neon-cyan to-neon-purple -z-10" />
                </div>
                <div>
                  <div className="font-display text-sm font-semibold">{v.name}</div>
                  <div className="text-xs text-muted-foreground">{v.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────── Innovation Showcase ─────────────────────────── */

const INNOVATIONS = [
  { name: "Robowars", tag: "Arena · 15kg", icon: Bot, spec: "128 teams · steel cage" },
  { name: "Aerothon", tag: "UAV · Powai Lake", icon: Rocket, spec: "vision-guided · Mach 0.4" },
  { name: "Quantum Quiz", tag: "Q-Core", icon: Atom, spec: "live from CERN · 5 rounds" },
  { name: "BCI Hack", tag: "Neuro · 36h", icon: Brain, spec: "1024-ch EEG kits provided" },
  { name: "Lightbox Nights", tag: "Main Stage", icon: Zap, spec: "drone swarm · 40K crowd" },
];

function Innovations() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div {...fadeUp()} className="mb-12 sm:mb-16 max-w-2xl">
          <SectionEyebrow>Marquee Events · 05</SectionEyebrow>
          <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            The <span className="text-gradient">headliners.</span>
          </h2>
        </motion.div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {INNOVATIONS.map((it, i) => (
            <motion.article
              key={it.name}
              {...fadeUp(i * 0.06)}
              whileHover={{ rotateX: -4, rotateY: 6, y: -6 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              style={{ transformStyle: "preserve-3d", perspective: 1000 }}
              className="group relative overflow-hidden rounded-2xl glass p-6"
            >
              <div className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                <div className="absolute -inset-24 bg-gradient-conic from-neon-cyan/30 via-neon-purple/30 to-neon-green/30 blur-3xl" />
              </div>
              <div className="relative">
                <div className="mb-6 grid h-14 w-14 place-items-center rounded-xl gradient-border">
                  <it.icon className="h-6 w-6 text-neon-cyan" />
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-neon-purple">{it.tag}</div>
                <h3 className="mt-1 font-display text-lg font-semibold">{it.name}</h3>
                <p className="mt-2 text-xs text-muted-foreground">{it.spec}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────── CTA ─────────────────────────── */

function CTA() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <motion.div {...fadeUp()} className="relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] gradient-border p-8 sm:p-14 md:p-20">
          <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
          <div className="pointer-events-none absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-neon-purple/40 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-neon-cyan/40 blur-3xl" />
          <div className="relative flex flex-col items-center text-center">
            <SectionEyebrow>Registrations Open</SectionEyebrow>
            <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
              Jack into <br className="hidden sm:block" />
              <span className="text-gradient animate-gradient">Techfest 2026.</span>
            </h2>
            <p className="mt-6 max-w-xl text-muted-foreground">
              Free entry for students. Free hostel accommodation for outstation delegates.
              Priority slots for hackathons, robowars and the Cyborg Expo close in 42 days.
            </p>
            <MagneticButton>
              <a href="#" className="group mt-10 inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-green px-8 sm:px-9 py-4 text-sm font-semibold text-background glow-cyan animate-gradient">
                Register Free <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </MagneticButton>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              <span className="flex items-center gap-2"><Shield className="h-3.5 w-3.5 text-neon-green" /> IIT Bombay · Powai</span>
              <span className="flex items-center gap-2"><Activity className="h-3.5 w-3.5 text-neon-cyan" /> Dec 26 – 28</span>
              <span className="flex items-center gap-2"><Sparkles className="h-3.5 w-3.5 text-neon-purple" /> Free Hostel Stay</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ────────────────────────────── Footer ─────────────────────────── */

function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl gradient-border">
                <Sparkles className="h-4 w-4 text-neon-cyan" />
              </span>
              <span className="font-display text-lg font-semibold tracking-[0.2em]">TECH<span className="text-cyan-glow">FEST</span></span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Asia's largest college science &amp; technology festival — organised by the students of IIT Bombay since 1998.
            </p>
            <div className="mt-6 flex gap-3">
              {[Twitter, Github, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" aria-label="social" className="grid h-10 w-10 place-items-center rounded-full glass transition-colors hover:border-neon-cyan/50 hover:text-neon-cyan">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="mb-4 font-display text-sm font-semibold">Arenas</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {["Robowars", "Hackathon", "Aerothon", "Cyborg Expo", "Fest Nights"].map((l) => (
                <li key={l}><a href="#" className="transition-colors hover:text-neon-cyan">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-display text-sm font-semibold">Fest</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {["About", "Sponsors", "Media", "Ambassadors", "Contact"].map((l) => (
                <li key={l}><a href="#" className="transition-colors hover:text-neon-cyan">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-display text-sm font-semibold">Uplink</h4>
            <p className="text-sm text-muted-foreground">Get event drops, speaker reveals and prize alerts.</p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-4 flex overflow-hidden rounded-full glass p-1">
              <input
                type="email"
                required
                placeholder="you@iitb.ac.in"
                className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm outline-none placeholder:text-muted-foreground"
                aria-label="Email address"
              />
              <button className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple px-4 py-2 text-xs font-semibold text-background transition-transform hover:scale-105">
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center font-mono text-[11px] uppercase tracking-widest text-muted-foreground sm:flex-row sm:text-left">
          <span>© 2026 Techfest, IIT Bombay · Powai, Mumbai 400076</span>
          <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-neon-green animate-pulse" /> Grid operational · Node IITB-01</span>
        </div>
      </div>
    </footer>
  );
}

/* ────────────────────────────── Loading + Progress ─────────────────────────── */

function LoadingOverlay() {
  const [gone, setGone] = useState(false);
  const [progress, setProgress] = useState(0);
  const [line, setLine] = useState(0);

  const bootLog = [
    "> initializing techfest.os v20.26 ......... [ ok ]",
    "> mounting /powai/core .................... [ ok ]",
    "> handshake · iit-bombay mainframe ........ [ ok ]",
    "> calibrating neural uplink ............... [ sync ]",
    "> decrypting biometric signature .......... [ pass ]",
    "> loading arenas · robowars · aerothon .... [ ok ]",
    "> jacking in ..............................",
  ];

  useEffect(() => {
    const total = 2600;
    const step = 40;
    let elapsed = 0;
    const id = setInterval(() => {
      elapsed += step;
      setProgress(Math.min(100, (elapsed / total) * 100));
      setLine(Math.min(bootLog.length - 1, Math.floor((elapsed / total) * bootLog.length)));
      if (elapsed >= total) {
        clearInterval(id);
        setTimeout(() => setGone(true), 350);
      }
    }, step);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] overflow-hidden bg-background text-neon-cyan"
        >
          {/* grid */}
          <div className="absolute inset-0 grid-lines opacity-40" />
          {/* scanlines */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-screen"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,245,255,0.6) 1px, transparent 1px)",
              backgroundSize: "100% 3px",
            }}
          />
          {/* sweeping scan bar */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 h-40 bg-gradient-to-b from-transparent via-neon-cyan/15 to-transparent"
            initial={{ y: "-40%" }}
            animate={{ y: "140%" }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
          />
          {/* corner brackets */}
          <div className="pointer-events-none absolute left-6 top-6 h-8 w-8 border-l-2 border-t-2 border-neon-cyan/80" />
          <div className="pointer-events-none absolute right-6 top-6 h-8 w-8 border-r-2 border-t-2 border-neon-cyan/80" />
          <div className="pointer-events-none absolute left-6 bottom-6 h-8 w-8 border-l-2 border-b-2 border-neon-purple/80" />
          <div className="pointer-events-none absolute right-6 bottom-6 h-8 w-8 border-r-2 border-b-2 border-neon-purple/80" />

          {/* top-left header */}
          <div className="absolute left-6 top-6 font-mono text-[10px] uppercase tracking-[0.4em] text-neon-cyan/80">
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-cyan opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-cyan" />
              </span>
              Techfest OS · Boot Sequence
            </span>
          </div>
          <div className="absolute right-6 top-6 font-mono text-[10px] uppercase tracking-[0.4em] text-neon-purple/80">
            Node · MUM-B-26
          </div>

          {/* center content */}
          <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6">
            {/* glitch title */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative mb-8 select-none font-display text-4xl font-bold tracking-tight sm:text-6xl"
            >
              <span className="text-gradient">TECHFEST</span>
              <motion.span
                aria-hidden
                className="absolute inset-0 text-neon-cyan/70 mix-blend-screen"
                animate={{ x: [0, -2, 2, 0, 1, 0], opacity: [0.4, 0.7, 0.4, 0.6, 0.3, 0.5] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
              >
                TECHFEST
              </motion.span>
              <motion.span
                aria-hidden
                className="absolute inset-0 text-neon-purple/60 mix-blend-screen"
                animate={{ x: [0, 2, -2, 1, 0], opacity: [0.3, 0.6, 0.2, 0.5, 0.3] }}
                transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
              >
                TECHFEST
              </motion.span>
            </motion.div>

            {/* orbital ring */}
            <div className="relative mb-8 h-24 w-24">
              <span className="absolute inset-0 rounded-full border border-neon-cyan/20" />
              <motion.span
                className="absolute inset-0 rounded-full border-2 border-transparent border-t-neon-cyan border-r-neon-cyan/40"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
              />
              <motion.span
                className="absolute inset-2 rounded-full border-2 border-transparent border-b-neon-purple border-l-neon-purple/40"
                animate={{ rotate: -360 }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
              />
              <motion.span
                className="absolute inset-5 rounded-full bg-neon-cyan/30 blur-md"
                animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.1, 0.9] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="absolute inset-0 grid place-items-center font-mono text-[10px] font-bold text-neon-cyan">
                {Math.floor(progress)}%
              </div>
            </div>

            {/* progress bar */}
            <div className="w-full max-w-md">
              <div className="mb-2 flex justify-between font-mono text-[9px] uppercase tracking-[0.35em] text-muted-foreground">
                <span>Uplink</span>
                <span className="text-neon-cyan">{Math.floor(progress).toString().padStart(3, "0")} / 100</span>
              </div>
              <div className="relative h-1.5 w-full overflow-hidden rounded-full border border-neon-cyan/20 bg-neon-cyan/5">
                <motion.div
                  className="h-full bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-green"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
                <motion.div
                  aria-hidden
                  className="absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                  animate={{ x: ["-4rem", "28rem"] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                />
              </div>

              {/* boot log */}
              <div className="mt-6 h-24 overflow-hidden rounded-md border border-neon-cyan/15 bg-neon-cyan/[0.03] p-3 font-mono text-[10px] leading-relaxed text-neon-cyan/80">
                {bootLog.slice(0, line + 1).map((l, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -4 }}
                    animate={{ opacity: i === line ? 1 : 0.55, x: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    {l}
                    {i === line && (
                      <motion.span
                        className="ml-1 inline-block h-3 w-1.5 -translate-y-[1px] bg-neon-cyan align-middle"
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 0.7, repeat: Infinity }}
                      />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-8 font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground">
              Jacking in · Do not disconnect
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-green"
    />
  );
}

/* ────────────────────────────── Page ─────────────────────────── */

export function LandingPage() {
  return (
    <div className="relative">
      <LoadingOverlay />
      <ScrollProgress />
      <CursorSpotlight />
      <Navbar />
      <main>
        <Hero />
        <Technology />
        <InteractiveCyborg />
        <Timeline />
        <Stats />
        <Testimonials />
        <Innovations />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
