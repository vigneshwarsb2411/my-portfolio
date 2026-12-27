"use client";

import { motion } from "framer-motion";
import { Layers, Shield, Globe, Rocket, Cloud, Zap, Sparkles, Bot, GraduationCap } from "lucide-react";
import { SectionHeading, SpotlightCard } from "./motion";

const architectureHighlights = [
  {
    icon: <Cloud size={22} className="text-blue-600" />,
    title: "Zero-Downtime OnPrem → Cloud Migration",
    company: "Rocket Companies · Principal Architect",
    description:
      "Architected and personally executed the full migration of on-premises database servers and 40 interdependent scalable, distributed microservices to the cloud with zero downtime using the Strangler Fig pattern — phased execution strategy, rollback safeguards, ADRs, and cross-team coordination across infrastructure and application teams.",
    role: "Sole architect and execution lead — designed the migration strategy using Strangler Fig, sequenced service cutovers, authored ADRs, and ensured data integrity throughout the transition.",
    impact: "40 microservices · Zero downtime · Full cloud adoption",
    tech: ["Strangler Fig", "Azure", "GCP", "Kubernetes", "Docker", "Microservices", "Cloud Migration", "CI/CD"],
  },
  {
    icon: <Shield size={22} className="text-blue-600" />,
    title: "OAuth-Secured APIM Gateway — Apigee",
    company: "Rocket Companies · Principal Architect",
    description:
      "Designed and implemented a large-scale OAuth 2.0-based API Management gateway using Azure APIM and Apigee — reduced API latency by 80%, securing and governing API access across the entire loan servicing ecosystem covering 5+ million loans. The platform now handles more than 2 billion API requests a month.",
    role: "Lead architect for the Azure APIM and Apigee integration and OAuth security model — defined gateway policies, rate limits, and authentication flows. Reduced API latency by 80% and established org-wide authentication standards.",
    impact: "80% API latency reduction · 2B+ requests a month · 5M+ loans governed",
    tech: ["Apigee", "OAuth 2.0", "API Management", "Security", "Azure", "Node.js"],
  },
  {
    icon: <Zap size={22} className="text-blue-600" />,
    title: "Event-Driven Payment Architecture",
    company: "Rocket Companies · Principal Architect",
    description:
      "Designed event-driven HELOC and Mortgage payment solutions using Outbox Pattern for guaranteed message delivery and Kafka event streaming for real-time processing. Eliminated dual-write inconsistencies across distributed payment services.",
    role: "Designed the end-to-end event architecture — Outbox Pattern implementation, Kafka topic strategy, consumer group design, and idempotency guarantees across payment services.",
    impact: "Guaranteed message delivery · Real-time payment processing at scale",
    tech: ["Kafka", "Outbox Pattern", "Event Streaming", "Distributed Systems"],
  },
  {
    icon: <Rocket size={22} className="text-blue-600" />,
    title: "Rocket Mortgage Integration",
    company: "Rocket Companies · Principal Architect",
    description:
      "Led the technical integration between Mr. Cooper and Rocket Mortgage — aligned complex loan data models, APIs, and servicing workflows across two of the largest US mortgage platforms using the Saga pattern for distributed transaction coordination.",
    role: "Architected the integration layer — data mapping, API contracts, and Saga-based orchestration workflows ensuring seamless loan transfer and eventual consistency across platforms.",
    impact: "Cross-platform integration at mortgage industry scale",
    tech: ["Saga Pattern", "Microservices", "REST APIs", "Azure", "Node.js", "Spring Boot", "Data Integration"],
  },
  {
    icon: <Globe size={22} className="text-blue-600" />,
    title: "White-Label Servicing Websites",
    company: "Rocket Companies · Principal Architect",
    description:
      "Architected white-label mortgage servicing products on a shared multi-tenant platform using CQRS and Circuit Breaker patterns, enabling branded digital experiences for partner servicers at scale.",
    role: "Led the architecture of the white-label platform — multi-tenancy design, theme system, CQRS implementation, Circuit Breaker patterns, and CI/CD pipeline setup.",
    impact: "Multiple brand launches · Single multi-tenant platform",
    tech: ["React.js", "Next.js", "Node.js", "Azure", "CQRS", "Circuit Breaker", "Multi-tenancy", "Tailwind CSS"],
  },
  {
    icon: <Sparkles size={22} className="text-blue-600" />,
    title: "Intent-Aware AI Servicing Experience",
    company: "Mortgage Servicing · AI Architecture",
    description:
      "Designed an AI-driven customer experience in which an LLM agent reads a customer's recent activity to work out what they most likely came to do — such as making a payment or downloading a statement — and surfaces that first on their dashboard, instead of making them navigate the site.",
    role: "Architected the intent platform and built MCP servers on top of existing microservices so the agent fetches data only through governed APIs, with guardrails that keep personal and loan data away from the model. Presented the design to senior leadership with a C4 model, one level per audience.",
    impact: "Contextual experience · PII guardrails · Leadership sign-off",
    tech: ["LLM Agents", "MCP", "Microservices", "AI Guardrails", "C4 Model", "API Management"],
  },
];

const engineeringProjects = [
  {
    icon: <Layers size={18} className="text-indigo-500" />,
    title: "Forbearance Application",
    company: "Rocket Companies",
    description:
      "Pandemic-era loan relief platform enabling customers to pause mortgage payments and enter modification workflows. Reached 100K+ homeowners during COVID-19.",
    role: "Led complex UI module development and distributed service integration.",
    tech: ["React.js", "Node.js", "Redux", "Redis", "Docker", "GCP", "Microservices"],
    impact: "100K+ customers served",
  },
  {
    icon: <Layers size={18} className="text-indigo-500" />,
    title: "Digital Home Advisor & One-Time Links",
    company: "Rocket Companies",
    description:
      "Customer self-service platform with live chat, digital advisory, and secure one-time access links to drive digital adoption.",
    role: "Designed and built the Messaging System, Live Chat, MFA flows, and one-time link infrastructure.",
    tech: ["React.js", "Node.js", "Context API", "MongoDB", "Azure Kubernetes", "MFA"],
    impact: "Drove digital-first customer adoption",
  },
  {
    icon: <Layers size={18} className="text-violet-500" />,
    title: "Integrations Operations Portal",
    company: "Verizon Data Services",
    description:
      "Real-time network monitoring platform — a single pane of glass for network engineers across Verizon's infrastructure.",
    role: "Built the interactive dashboard and REST services with live monitoring via Socket.IO.",
    tech: ["React.js", "Node.js", "Socket.IO", "RabbitMQ", "Material UI"],
    impact: "Real-time visibility for network operations",
  },
  {
    icon: <Layers size={18} className="text-slate-400" />,
    title: "Lloyds Banking Group — Frontend Library",
    company: "Wipro Digital",
    description:
      "Reusable React component library for one of the UK's largest banks, and co-developed Quizart — an internal BFSI learning app.",
    role: "Engineered reusable React components and responsive layouts, full-stack on Quizart.",
    tech: ["React.js", "Node.js", "Socket.IO", "Material UI", "Bootstrap"],
    impact: "Library adopted across Lloyds digital products",
  },
];

const independentProjects = [
  {
    icon: <Bot size={18} className="text-blue-500" />,
    title: "RAG AI Agents",
    description:
      "Retrieval-augmented generation agents built on large language models, grounded in a vector database so answers come from real source documents.",
    tech: ["Claude", "RAG", "Vector Database", "LLM Agents"],
  },
  {
    icon: <GraduationCap size={18} className="text-blue-500" />,
    title: "CoTeachly",
    description:
      "A teacher-focused school app for K-12 schools in Tamil Nadu, India, with daily dashboards, attendance and homework tracking for teachers.",
    tech: ["EdTech", "K-12"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="Featured work">Projects &amp; Impact</SectionHeading>

        {/* Architecture Highlights */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              Architecture Highlights
            </span>
            <span className="text-xs bg-blue-600 text-white font-semibold px-2 py-0.5 rounded-full">
              Principal Architect · Rocket Companies
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {architectureHighlights.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={i === architectureHighlights.length - 1 && architectureHighlights.length % 2 === 1 ? "md:col-span-2" : ""}
              >
              <SpotlightCard className="h-full bg-white dark:bg-slate-800/70 rounded-3xl border border-blue-100 dark:border-blue-900/50 p-7 flex flex-col hover:shadow-2xl hover:shadow-blue-900/10 hover:border-blue-200 dark:hover:border-blue-700 transition-[border-color,box-shadow]">
                <div className="flex h-full flex-col">
                <div className="flex items-start justify-between mb-4">
                  <motion.div
                    whileHover={{ rotate: 8, scale: 1.1 }}
                    className="w-11 h-11 bg-gradient-to-br from-blue-50 to-sky-100 dark:from-blue-900/50 dark:to-sky-900/30 rounded-xl flex items-center justify-center flex-shrink-0"
                  >
                    {project.icon}
                  </motion.div>
                  <span className="font-display text-sm font-semibold text-slate-300 dark:text-slate-600 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg leading-snug mb-1 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-semibold text-blue-600 mb-3">
                  {project.company}
                </p>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                  {project.description}
                </p>

                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-3 mb-4">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">
                    Architect&apos;s Role
                  </p>
                  <p className="text-sm text-slate-700 dark:text-slate-300">{project.role}</p>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <span className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {project.impact}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-medium bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 px-2.5 py-0.5 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                </div>
              </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Engineering Projects */}
        <div>
          <div className="flex items-center gap-3 mb-6 mt-12">
            <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
              Engineering Projects
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {engineeringProjects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="bg-white dark:bg-slate-800/70 rounded-2xl border border-slate-100 dark:border-slate-700/70 p-5 flex flex-col hover:border-blue-200 dark:hover:border-blue-700 hover:shadow-xl hover:shadow-blue-900/5 transition-[border-color,box-shadow]"
              >
                <div className="mb-3">{project.icon}</div>
                <h3 className="font-bold text-slate-800 dark:text-white text-sm mb-0.5 leading-snug">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 mb-3">{project.company}</p>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-3 flex-1">
                  {project.description}
                </p>
                <div className="flex items-center gap-1.5 mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400 flex-shrink-0" />
                  <span className="text-xs text-slate-500 dark:text-slate-400">{project.impact}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-400 px-2 py-0.5 rounded-full">
                      +{project.tech.length - 4}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Independent Projects */}
        <div>
          <div className="flex items-center gap-3 mb-6 mt-12">
            <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
              Independent Projects
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {independentProjects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="bg-white dark:bg-slate-800/70 rounded-2xl border border-slate-100 dark:border-slate-700/70 p-6 flex flex-col hover:border-blue-200 dark:hover:border-blue-700 hover:shadow-xl hover:shadow-blue-900/5 transition-[border-color,box-shadow]"
              >
                <div className="mb-3 w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center">
                  {project.icon}
                </div>
                <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg mb-2 leading-snug">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
