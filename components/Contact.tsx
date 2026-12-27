"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, MapPin, ArrowUpRight } from "lucide-react";
import { Reveal, SectionHeading, Magnetic } from "./motion";

const contactLinks = [
  {
    icon: <Mail size={18} className="text-blue-600" />,
    label: "Email",
    value: "vigneshwar2411@gmail.com",
    href: "mailto:vigneshwar2411@gmail.com",
  },
  {
    icon: <Linkedin size={18} className="text-blue-600" />,
    label: "LinkedIn",
    value: "linkedin.com/in/vsb2411",
    href: "https://www.linkedin.com/in/vsb2411",
  },
  {
    icon: <MapPin size={18} className="text-blue-600" />,
    label: "Location",
    value: "Dallas, Texas, USA",
    href: null,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-white dark:bg-[#0b1120]">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading eyebrow="Get in touch">Let&apos;s Connect</SectionHeading>

        <Reveal delay={0.1}>
          <div className="glow-border rounded-3xl">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-8 md:p-12 text-white">
              <div aria-hidden className="blob-a absolute -top-20 -right-20 w-72 h-72 rounded-full bg-sky-400/30 blur-3xl" />
              <div aria-hidden className="blob-b absolute -bottom-24 -left-10 w-72 h-72 rounded-full bg-indigo-400/30 blur-3xl" />

              <div className="relative grid md:grid-cols-[1.1fr_1fr] gap-10 items-center">
                <div>
                  <p className="font-display text-2xl md:text-3xl font-bold leading-tight mb-4">
                    I&apos;m open to discussing architecture consulting, technical
                    leadership roles, or just connecting with fellow engineers.
                  </p>
                  <Magnetic>
                    <a
                      href="mailto:vigneshwar2411@gmail.com"
                      className="group inline-flex items-center gap-2 rounded-xl bg-white text-blue-700 font-semibold px-6 py-3 shadow-lg shadow-blue-950/30"
                    >
                      Say hello
                      <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </Magnetic>
                </div>

                <div className="space-y-3">
                  {contactLinks.map((link, i) => {
                    const inner = (
                      <>
                        <div className="w-11 h-11 bg-white/15 rounded-xl flex items-center justify-center flex-shrink-0 text-white [&_svg]:text-white">
                          {link.icon}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs text-blue-100/80 font-medium">{link.label}</p>
                          <p className="text-sm font-semibold break-words">{link.value}</p>
                        </div>
                      </>
                    );
                    const cls =
                      "flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 backdrop-blur px-4 py-3 transition-colors";
                    return (
                      <motion.div
                        key={link.label}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                        whileHover={link.href ? { x: 6 } : undefined}
                      >
                        {link.href ? (
                          <a
                            href={link.href}
                            target={link.href.startsWith("http") ? "_blank" : undefined}
                            rel="noreferrer"
                            className={`${cls} hover:bg-white/15`}
                          >
                            {inner}
                          </a>
                        ) : (
                          <div className={cls}>{inner}</div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
