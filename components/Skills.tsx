"use client";

import { motion } from "framer-motion";
import { SectionHeading, SpotlightCard, staggerChild, staggerParent } from "./motion";

const skillCategories = [
  {
    category: "Languages",
    skills: ["JavaScript", "TypeScript", "HTML5", "CSS3"],
  },
  {
    category: "Frontend",
    skills: ["React.js", "Next.js", "Gatsby.js", "Redux", "Context API", "Tailwind CSS"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "Seneca.js", "Spring Boot", "REST APIs"],
  },
  {
    category: "Databases",
    skills: ["MongoDB", "MySQL", "Redis", "RabbitMQ"],
  },
  {
    category: "Messaging",
    skills: ["Kafka", "RabbitMQ", "Socket.IO"],
  },
  {
    category: "Cloud & DevOps",
    skills: ["Azure", "Azure Kubernetes Service", "Google Cloud Platform", "Docker", "Jenkins", "VSTS"],
  },
  {
    category: "API & Security",
    skills: ["Apigee", "OAuth 2.0", "API Management", "MFA", "JWT", "Open Market"],
  },
  {
    category: "Architecture",
    skills: ["Microservices", "Scalable Microservices", "Event-Driven Architecture", "Design Patterns", "Clean Code", "Distributed Systems", "Multi-Tenant Systems", "White-Label Products", "Cloud Migration"],
  },
  {
    category: "Practices",
    skills: ["Agile / Scrum", "Performance Optimization", "Team Leadership", "Technical Mentoring", "Code Review"],
  },
  {
    category: "Monitoring & Observability",
    skills: ["New Relic", "Dynatrace", "Azure App Insights", "Splunk", "Graylog", "Airbrake"],
  },
  {
    category: "AI & Productivity Tools",
    skills: ["Claude Code", "GitHub Copilot"],
  },
  {
    category: "Certifications",
    skills: [
      "MERN Stack Developer — NIIT Stackroute",
      "Prompt Engineering & Programming with OpenAI — Columbia University",
      "AWS Certified Cloud Practitioner",
    ],
  },
];

const marquee = ["Java", "Spring Boot", "Kafka", "Redis", "Azure", "GCP", "Kubernetes", "Docker", "Apigee", "OAuth 2.0", "React", "Next.js", "Node.js", "TypeScript", "MongoDB", "MySQL", "Microservices", "CQRS", "Saga", "Outbox", "Dynatrace", "Splunk"];

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 bg-white dark:bg-[#0b1120]">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="Toolkit">Skills &amp; Technologies</SectionHeading>
      </div>

      {/* Moving strip of core tech */}
      <div className="marquee relative mb-14 overflow-hidden border-y border-slate-100 dark:border-slate-800 py-4 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <div className="marquee-track flex w-max gap-10">
          {[...marquee, ...marquee].map((t, i) => (
            <span
              key={i}
              aria-hidden={i >= marquee.length}
              className="font-display text-xl md:text-2xl font-semibold text-slate-300 dark:text-slate-600 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard
                tilt={4}
                className="h-full bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/70 rounded-2xl p-6 hover:border-blue-200 dark:hover:border-blue-700 transition-colors"
              >
                <h3 className="flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                  {cat.category}
                </h3>
                <motion.div
                  className="flex flex-wrap gap-2"
                  variants={staggerParent}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                >
                  {cat.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={staggerChild}
                      whileHover={{ y: -2 }}
                      className="text-sm text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-700/70 border border-slate-200 dark:border-slate-600 px-3 py-1 rounded-lg font-medium cursor-default hover:border-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
