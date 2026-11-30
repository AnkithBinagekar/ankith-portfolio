"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin, ArrowUpRight, Layers, Server, Cpu } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { H1, Text } from "@/components/ui/typography";
import { fadeIn, staggerContainer } from "@/config/animations";
import { socials } from "@/data/socials";

const focusAreas = [
  {
    index: "01",
    label: "Full-Stack Web",
    detail: "React.js, TypeScript, Tailwind CSS, REST API Integration",
    icon: Layers,
  },
  {
    index: "02",
    label: "Backend & Cloud",
    detail: "Python, FastAPI, SQL, Docker, AWS EC2 & API Gateway",
    icon: Server,
  },
  {
    index: "03",
    label: "AI / ML Products",
    detail: "NLP, RAG Pipelines, ChromaDB, OCR, Computer Vision",
    icon: Cpu,
  },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative scroll-mt-20 border-b border-border overflow-hidden"
    >
      {/* Subtle technical grid & restrained top accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-engineering-grid [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_65%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[360px] w-[720px] rounded-full bg-accent/[0.08] blur-[120px]"
      />

      <Container className="relative z-10 pt-16 pb-20 md:pt-24 md:pb-28 lg:pt-28 lg:pb-32">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end"
        >
          {/* Left Primary Editorial Column */}
          <div className="lg:col-span-8 flex flex-col items-start">
            <motion.div
              variants={fadeIn}
              className="mb-8 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-[12px] font-mono text-foreground/90">
                <span aria-hidden="true" className="relative flex h-2 w-2 items-center justify-center">
                  <span className="absolute inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400/50 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Open to Opportunities
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/70 px-3 py-1.5 text-[12px] font-mono text-muted-foreground">
                <MapPin aria-hidden="true" size={13} className="text-accent-soft" />
                {socials.location}
              </span>
            </motion.div>

            <motion.p
              variants={fadeIn}
              className="mb-4 font-mono text-[12px] uppercase tracking-[0.2em] text-muted-foreground"
            >
              Ankith Binagekar — Full-Stack Developer
            </motion.p>

            <motion.div variants={fadeIn}>
              <H1 className="max-w-3xl">
                Building intelligent products.{" "}
                <span className="text-muted-foreground">
                  From interfaces to{" "}
                  <span className="text-foreground relative">
                    AI systems
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-accent via-accent-soft to-transparent"
                    />
                  </span>
                  .
                </span>
              </H1>
            </motion.div>

            <motion.div variants={fadeIn} className="mt-7 max-w-2xl">
              <Text muted className="text-[16.5px] md:text-[18px] leading-[1.7]">
                Full-Stack Developer with internship and project experience
                building web applications, REST APIs, and AI-powered products
                using React, Python, FastAPI, SQL databases, Docker, and AWS.
              </Text>
            </motion.div>

            <motion.div
              variants={fadeIn}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Button asChild variant="primary" size="lg" className="group">
                <a href="#projects">
                  View Projects
                  <ArrowRight
                    aria-hidden="true"
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </a>
              </Button>

              <Button asChild variant="secondary" size="lg">
                <a
                  href="/Ankith-Binagekar.pdf"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Download Resume (opens in a new tab)"
                >
                  <Download aria-hidden="true" size={16} className="text-accent-soft" />
                  Download Resume
                </a>
              </Button>
            </motion.div>

            <motion.div
              variants={fadeIn}
              className="mt-8 flex items-center gap-5 pt-6 border-t border-border/70 w-full max-w-md"
            >
              <a
                href={socials.links[0].url}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="group inline-flex items-center gap-2 text-[13.5px] font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                <FaGithub aria-hidden="true" size={16} />
                <span>GitHub</span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={13}
                  className="text-muted-foreground/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-soft"
                />
              </a>
              <span aria-hidden="true" className="h-3.5 w-px bg-border" />
              <a
                href={socials.links[1].url}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="group inline-flex items-center gap-2 text-[13.5px] font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                <FaLinkedin aria-hidden="true" size={16} />
                <span>LinkedIn</span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={13}
                  className="text-muted-foreground/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-soft"
                />
              </a>
            </motion.div>
          </div>

          {/* Right Architectural Engineering Index */}
          <motion.aside
            variants={fadeIn}
            aria-label="Engineering focus overview"
            className="lg:col-span-4 w-full"
          >
            <div className="rounded-2xl border border-border bg-surface/90 backdrop-blur-sm overflow-hidden">
              <div className="flex items-center justify-between border-b border-border px-5 py-3.5 bg-background/50">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  Engineering Focus
                </span>
                <span className="font-mono text-[11px] text-accent-soft">
                  Full-Stack · AI
                </span>
              </div>

              <div className="divide-y divide-border/80">
                {focusAreas.map((area) => {
                  const Icon = area.icon;
                  return (
                    <div
                      key={area.index}
                      className="group px-5 py-4 transition-colors hover:bg-surface-elevated/70"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2.5">
                          <Icon
                            aria-hidden="true"
                            size={15}
                            className="text-accent-soft shrink-0"
                          />
                          <span className="font-heading text-[14.5px] font-medium text-foreground">
                            {area.label}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-muted-foreground/60">
                          {area.index}
                        </span>
                      </div>
                      <p className="font-mono text-[12px] text-muted-foreground leading-relaxed pl-[25px]">
                        {area.detail}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-border px-5 py-3.5 bg-background/40 flex items-center justify-between text-[12px] font-mono">
                <span className="text-muted-foreground">B.E. IT Graduate</span>
                <span className="text-foreground/90">PCCE · Jul 2026</span>
              </div>
            </div>
          </motion.aside>
        </motion.div>
      </Container>
    </section>
  );
}
