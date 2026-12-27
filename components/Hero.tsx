"use client";

import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Linkedin, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CountUp, Magnetic } from "./motion";

const ease = [0.22, 1, 0.36, 1] as const;

const roles = [
  "Technical Architect",
  "Principal Information Systems Engineer",
  "Event-driven systems designer",
  "Engineering team lead",
];

const stats = [
  { value: "12+", label: "Years Experience" },
  { value: "5M+", label: "Loans Governed" },
  { value: "40+", label: "Microservices Migrated" },
];

const orbit = ["Kafka", "Spring Boot", "Azure", "Apigee", "React", "Kubernetes"];

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2800);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-flex h-[1.5em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease }}
          className="text-blue-600 dark:text-blue-400 whitespace-nowrap"
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Word({ text, delay, className = "" }: { text: string; delay: number; className?: string }) {
  return (
    <span className="inline-block overflow-hidden pb-2 -mb-2 align-bottom">
      <motion.span
        className={`inline-block ${className}`}
        initial={{ y: "110%", rotate: 4 }}
        animate={{ y: "0%", rotate: 0 }}
        transition={{ duration: 0.9, delay, ease }}
      >
        {text}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  // Photo tilts gently toward the pointer
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 18 });
  const rotY = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), { stiffness: 150, damping: 18 });

  return (
    <section
      ref={sectionRef}
      id="hero"
      onMouseMove={(e) => {
        px.set(e.clientX / window.innerWidth - 0.5);
        py.set(e.clientY / window.innerHeight - 0.5);
      }}
      className="min-h-[100svh] flex flex-col justify-center relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-950 dark:via-[#0b1120] dark:to-slate-900"
    >
      {/* Dot grid that fades out at the edges */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-50 dark:opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #cbd5e1 1px, transparent 0)",
          backgroundSize: "34px 34px",
        }}
      />

      {/* Drifting colour fields */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="blob-a absolute -top-24 right-[-6rem] w-[34rem] h-[34rem] rounded-full bg-blue-300/40 dark:bg-blue-600/25 blur-3xl" />
        <div className="blob-b absolute bottom-[-8rem] left-[-6rem] w-[28rem] h-[28rem] rounded-full bg-sky-200/50 dark:bg-sky-500/15 blur-3xl" />
        <div className="blob-c absolute top-1/3 left-1/2 w-[20rem] h-[20rem] rounded-full bg-indigo-200/40 dark:bg-indigo-500/15 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 pt-28 pb-24 md:py-32 w-full">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
          {/* Left: text content */}
          <motion.div className="flex-1 min-w-0" style={{ y: contentY, opacity: contentOpacity }}>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full border border-blue-200/70 dark:border-blue-500/30 bg-white/70 dark:bg-white/5 backdrop-blur px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to architecture and technical leadership roles
            </motion.div>

            {/* Name */}
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white leading-[1.02] tracking-tight mb-5">
              <Word text="Vigneshwar" delay={0.15} /> <Word text="S" delay={0.25} />
              <br />
              <Word text="Balakrishnan" delay={0.35} className="text-sheen" />
            </h1>

            {/* Title */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-lg md:text-xl font-semibold text-slate-500 dark:text-slate-400 mb-4"
            >
              <RotatingRole />
            </motion.p>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-slate-500 dark:text-slate-400 text-sm mb-8"
            >
              <MapPin size={14} />
              <span>Dallas, Texas, USA → Relocating to Chennai, India</span>
              <span className="mx-2 text-slate-300 dark:text-slate-700">|</span>
              <span>Rocket Companies</span>
            </motion.div>

            {/* Summary */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="max-w-xl text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-10"
            >
              12+ years architecting and delivering high-scale full-stack solutions
              across fintech and enterprise. I design scalable distributed microservices,
              multi-tenant platforms, white-label products, and developer experiences
              that power millions of users.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <Magnetic>
                <a
                  href="#projects"
                  className="group relative inline-flex items-center gap-2 overflow-hidden bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-blue-600/25 transition-shadow hover:shadow-blue-600/40"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <span className="relative">View My Work</span>
                  <ArrowRight size={16} className="relative transition-transform group-hover:translate-x-1" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-white/80 dark:bg-white/5 backdrop-blur hover:bg-white dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 font-semibold px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-700 transition-colors"
                >
                  Get In Touch
                </a>
              </Magnetic>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="flex items-center gap-3"
            >
              {[
                { href: "https://www.linkedin.com/in/vsb2411", label: "LinkedIn", icon: <Linkedin size={18} />, ext: true },
                { href: "mailto:vigneshwar2411@gmail.com", label: "Email", icon: <Mail size={18} />, ext: false },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target={s.ext ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={s.label}
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-white/5 text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-300 dark:hover:border-blue-500/50 transition-colors"
                >
                  {s.icon}
                </motion.a>
              ))}
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.2, ease }}
              className="mt-12 grid grid-cols-3 gap-3 sm:gap-4 max-w-md"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] backdrop-blur px-3 py-4 text-center"
                >
                  <CountUp
                    value={stat.value}
                    className="block font-display text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tabular-nums"
                  />
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-tight">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: photo */}
          <motion.div
            className="flex-shrink-0"
            style={{ y: photoY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
          >
            <motion.div className="relative" style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 1000 }}>
              {/* Orbit ring with tech labels */}
              <motion.div
                aria-hidden
                className="absolute left-1/2 top-1/2 w-[22rem] h-[22rem] md:w-[27rem] md:h-[27rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-blue-300/60 dark:border-blue-500/25"
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              >
                {orbit.map((t, i) => {
                  const a = (i / orbit.length) * Math.PI * 2;
                  return (
                    <span
                      key={t}
                      className="absolute hidden sm:block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300 shadow-sm"
                      style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%` }}
                    >
                      {t}
                    </span>
                  );
                })}
              </motion.div>

              <div className="glow-border relative w-64 h-80 md:w-72 md:h-96 rounded-[2rem] p-1.5 bg-white/70 dark:bg-slate-900/70 shadow-2xl shadow-blue-900/10">
                <div className="relative w-full h-full rounded-[1.6rem] overflow-hidden">
                  <Image
                    src="/profile-v2.jpg"
                    alt="Vigneshwar S Balakrishnan"
                    fill
                    sizes="(min-width: 768px) 288px, 256px"
                    className="object-cover object-top scale-105 transition-transform duration-700 hover:scale-110"
                    priority
                  />
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3, duration: 0.6, ease }}
                className="absolute -bottom-5 -left-6 md:-left-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl px-4 py-3"
              >
                <p className="text-[11px] text-slate-500 dark:text-slate-400">API gateway</p>
                <p className="font-display text-lg font-bold text-slate-900 dark:text-white">80% lower latency</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 text-slate-400 hover:text-blue-600"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.6 }, y: { duration: 1.8, repeat: Infinity, ease: "easeInOut" } }}
      >
        <ArrowDown size={18} />
      </motion.a>
    </section>
  );
}
