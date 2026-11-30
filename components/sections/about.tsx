"use client";

import { motion } from "framer-motion";
import { Code2, Server, Sparkles } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Text } from "@/components/ui/typography";
import { SectionHeader } from "@/components/ui/section-header";
import { fadeIn, staggerContainer, viewportConfig } from "@/config/animations";

const coreAreas = [
  {
    index: "01",
    title: "Full-Stack Product Development",
    description:
      "Building responsive React interfaces, backend services, and REST API integrations with clean state management and role-based access control.",
    icon: Code2,
  },
  {
    index: "02",
    title: "Backend & Cloud Engineering",
    description:
      "Developing FastAPI and Node.js services backed by SQL and NoSQL databases, containerized with Docker and deployed on AWS with systemd automation.",
    icon: Server,
  },
  {
    index: "03",
    title: "Practical AI / ML Engineering",
    description:
      "Integrating NLP, RAG pipelines, layout-aware OCR, and inference workflows into usable web and desktop applications.",
    icon: Sparkles,
  },
];

export function About() {
  return (
    <Section id="about" className="border-b border-border bg-surface/40">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Asymmetric Left Sticky Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeader
              label="01 / About"
              title="Developing full-stack products across web interfaces, APIs, and applied AI."
              className="mb-8"
            />

            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              variants={fadeIn}
              className="border-l-2 border-accent/60 pl-5 py-1"
            >
              <p className="text-[15px] leading-relaxed text-foreground/85 font-medium">
                Hands-on across frontend-backend integration, containerized cloud
                deployment, and practical AI/ML product engineering.
              </p>
            </motion.div>
          </div>

          {/* Right Narrative & Three Core Focus Areas */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="lg:col-span-7 space-y-10"
          >
            <motion.div variants={fadeIn} className="space-y-5">
              <Text className="text-[17px] md:text-[18px] leading-[1.75] text-foreground/95">
                I am a Full-Stack Developer with internship and project experience
                building web applications, REST APIs, and AI-powered products. My
                core stack spans React, Python, FastAPI, SQL databases, Docker,
                and AWS deployment.
              </Text>

              <Text muted>
                During my internship at Mevreon.ai, I migrated healthcare AI
                proof-of-concepts from Streamlit into decoupled React and FastAPI
                architectures, containerized MRI inference services on AWS EC2,
                built interactive analytics dashboards, and automated post-boot
                service initialization with Linux systemd to improve operational
                reliability and reduce cloud costs.
              </Text>

              <Text muted>
                Across independent projects, I have built RAG and OCR document
                evaluation workflows, a real-time offline computer vision desktop
                application in Python and PyQt5, and a role-based MERN platform
                for residential operations—focusing on reliable frontend-backend
                integration and straightforward deployment.
              </Text>
            </motion.div>

            {/* Three Core Engineering Areas */}
            <motion.div
              variants={fadeIn}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-border"
            >
              {coreAreas.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.index}
                    className="rounded-xl border border-border bg-background/70 p-5 flex flex-col gap-3 transition-colors hover:border-border-strong"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-accent-soft">
                        <Icon aria-hidden="true" size={16} />
                      </span>
                      <span className="font-mono text-[11px] text-muted-foreground/60">
                        {item.index}
                      </span>
                    </div>
                    <h3 className="font-heading text-[15px] font-semibold text-foreground tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
