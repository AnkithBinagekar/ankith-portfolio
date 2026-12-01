"use client";

import { motion } from "framer-motion";
import {
  Terminal,
  BrainCircuit,
  Server,
  Layout,
  Cloud,
  Database,
  Cpu,
} from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui";
import { fadeIn, staggerContainer, viewportConfig } from "@/config/animations";
import { skillsData } from "@/data/skills";

const categoryIcons: Record<string, typeof Terminal> = {
  Languages: Terminal,
  Frontend: Layout,
  Backend: Server,
  "Cloud & DevOps": Cloud,
  Databases: Database,
  "AI/ML": BrainCircuit,
  "Core Concepts": Cpu,
};

export function Skills() {
  return (
    <Section id="skills" className="border-b border-border bg-surface/40">
      <Container>
        <SectionHeader
          label="05 / Skills"
          title="Technical Capabilities"
          description="Languages, frameworks, cloud tooling, databases, and computer science fundamentals used across my internship and projects."
        />

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          className="rounded-2xl border border-border bg-background overflow-hidden divide-y divide-border"
        >
          {skillsData.map((category, index) => {
            const Icon = categoryIcons[category.title] ?? Terminal;
            const formattedIndex = String(index + 1).padStart(2, "0");

            return (
              <motion.div
                key={category.title}
                variants={fadeIn}
                className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 px-6 py-6 md:px-8 md:py-7 transition-colors duration-200 hover:bg-surface/80"
              >
                {/* Capability Group Label */}
                <div className="md:col-span-4 flex items-center gap-3.5">
                  <span className="font-mono text-[11px] text-muted-foreground/60 w-5 shrink-0">
                    {formattedIndex}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground group-hover:border-accent/40 group-hover:text-accent-soft transition-colors shrink-0">
                    <Icon aria-hidden="true" size={15} />
                  </span>
                  <h3 className="font-heading text-[16px] md:text-[17px] font-semibold tracking-tight text-foreground">
                    {category.title}
                  </h3>
                </div>

                {/* Clean Typographic Skill List */}
                <div className="md:col-span-8 flex flex-wrap items-center gap-x-2.5 gap-y-2 md:pl-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center rounded-md border border-border/80 bg-surface px-3 py-1.5 text-[13px] font-mono text-foreground/85 transition-colors duration-200 group-hover:border-border-strong/90 hover:!border-accent/50 hover:!text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </Section>
  );
}
