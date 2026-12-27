"use client";

import { motion } from "framer-motion";
import { Code2, Layers, Users, Zap } from "lucide-react";
import { Reveal, SectionHeading, SpotlightCard, staggerChild, staggerParent } from "./motion";

const highlights = [
  {
    icon: <Layers size={20} className="text-blue-600" />,
    title: "Architecture First",
    description:
      "Designing scalable, event-driven microservices architectures for fintech platforms serving millions of customers.",
  },
  {
    icon: <Code2 size={20} className="text-blue-600" />,
    title: "Full Stack Depth",
    description:
      "End-to-end ownership from React UIs and Node.js APIs to cloud infrastructure on Azure and Google Cloud.",
  },
  {
    icon: <Zap size={20} className="text-blue-600" />,
    title: "Performance at Scale",
    description:
      "Optimizing high-traffic applications with Redis caching, Kubernetes orchestration, and distributed systems.",
  },
  {
    icon: <Users size={20} className="text-blue-600" />,
    title: "Technical Leadership",
    description:
      "Leading cross-functional engineering teams, driving design reviews, and mentoring developers across the stack.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white dark:bg-[#0b1120]">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="About me" className="mb-6">
          Turning complexity into
          <br />
          <span className="text-sheen">elegant systems</span>
        </SectionHeading>

        <div className="grid md:grid-cols-2 gap-12 mt-10">
          {/* Bio */}
          <Reveal x={-24} y={0} delay={0.1} className="space-y-5 text-slate-600 dark:text-slate-300 leading-relaxed text-[17px]">
            <p>
              I&apos;m <strong className="text-slate-800 dark:text-white">Vigneshwar Balakrishnan</strong>, a
              Full Stack Technical Architect with over <strong className="text-slate-800 dark:text-white">12 years</strong> of
              experience building and scaling enterprise-grade web applications.
            </p>
            <p>
              Currently serving as <strong className="text-slate-800 dark:text-white">Principal Information Systems Engineer</strong> at{" "}
              <strong className="text-slate-800 dark:text-white">Rocket Companies (Formerly Mr. Cooper)</strong> — in Dallas, Texas, architecting
              high-impact digital transformation initiatives across fintech and enterprise mortgage platforms.
            </p>
            <p>
              My expertise spans the full delivery lifecycle: from whiteboarding
              distributed system designs to shipping production-ready features
              with React, Node.js, and cloud-native tooling. I&apos;ve led critical
              fintech products — including pandemic forbearance solutions and
              customer self-service platforms — that directly serve hundreds of
              thousands of homeowners across the US.
            </p>
            <p>
              I&apos;m passionate about clean code, event-driven architecture, and
              empowering teams to build with confidence.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="https://www.linkedin.com/in/vsb2411"
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-blue-600 hover:underline"
              >
                LinkedIn →
              </a>
            </div>
          </Reveal>

          {/* Highlight cards */}
          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map((item) => (
              <motion.div key={item.title} variants={staggerChild}>
              <SpotlightCard className="h-full bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/70 rounded-2xl p-5 hover:border-blue-200 dark:hover:border-blue-700 transition-colors">
                <motion.div
                  className="mb-3 w-10 h-10 rounded-xl bg-blue-100/70 dark:bg-blue-500/15 flex items-center justify-center"
                  whileHover={{ rotate: -8, scale: 1.1 }}
                >
                  {item.icon}
                </motion.div>
                <h3 className="font-semibold text-slate-800 dark:text-white mb-1.5 text-sm">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
