"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui";
import { fadeIn, staggerContainer, viewportConfig } from "@/config/animations";
import { educationData } from "@/data/education";

export function Education() {
  return (
    <Section id="education" className="border-b border-border bg-surface/40">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Header Column */}
          <div className="lg:col-span-4">
            <SectionHeader
              label="06 / Education"
              title="Academic Background"
              description="Engineering degree and computer engineering diploma grounded in core CS and software development."
              className="mb-0"
            />
          </div>

          {/* Right Compact Academic Timeline */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={viewportConfig}
            className="lg:col-span-8 relative"
          >
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-[15px] top-4 bottom-4 w-px bg-border"
            />

            <div className="space-y-6">
              {educationData.map((edu, idx) => (
                <motion.article
                  key={edu.id}
                  variants={fadeIn}
                  className="relative sm:pl-12 group"
                >
                  <div
                    aria-hidden="true"
                    className="hidden sm:flex absolute left-0 top-6 h-8 w-8 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground group-hover:border-accent/50 group-hover:text-accent-soft transition-colors"
                  >
                    <GraduationCap size={15} />
                  </div>

                  <div className="rounded-2xl border border-border bg-background p-6 md:p-7 transition-colors hover:border-border-strong">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div>
                        <h3 className="font-heading text-lg md:text-xl font-semibold tracking-tight text-foreground">
                          {edu.degree}
                        </h3>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[14.5px] text-muted-foreground">
                          <span className="text-foreground/85">{edu.institution}</span>
                          <span aria-hidden="true" className="text-border-strong">
                            /
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-[12px]">
                            <MapPin aria-hidden="true" size={12} className="text-muted-foreground/70" />
                            {edu.location}
                          </span>
                        </div>
                      </div>

                      <span className="inline-flex items-center self-start rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-[12px] text-accent-soft shrink-0">
                        {edu.duration.trim()}
                      </span>
                    </div>

                    {edu.coursework && edu.coursework.length > 0 && (
                      <div className="mt-5 pt-4 border-t border-border/70">
                        <span className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground/80 mb-2.5">
                          Relevant Coursework
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {edu.coursework.map((course) => (
                            <Badge key={course} variant="subtle">
                              {course}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    <span className="sr-only">
                      Education entry {idx + 1} of {educationData.length}
                    </span>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
