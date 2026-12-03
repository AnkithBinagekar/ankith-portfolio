"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Calendar, Terminal, ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { LogoContainer, SectionHeader } from "@/components/ui";
import { fadeIn, staggerContainer, viewportConfig } from "@/config/animations";
import { experiences } from "@/data/experience";
import { cn } from "@/lib/utils";

const highlightedMetrics = [
  "3 AI healthcare proof-of-concepts",
  "4-modality MRI datasets",
  "10+ interactive dashboards",
  "150+ generated slices down to 60 clinically relevant outputs",
  "100% of demo-service initialization",
  "4 systemd services",
  "approximately 30 minutes of manual SSH/backend/tunnel setup to zero post-boot intervention",
];

function renderWithMetricEmphasis(text: string) {
  const parts: Array<{ text: string; emphasize: boolean }> = [
    { text, emphasize: false },
  ];

  for (const phrase of highlightedMetrics) {
    for (let i = 0; i < parts.length; i++) {
      const segment = parts[i];
      if (segment.emphasize) continue;

      const idx = segment.text.indexOf(phrase);
      if (idx === -1) continue;

      const before = segment.text.slice(0, idx);
      const after = segment.text.slice(idx + phrase.length);
      const replacement: Array<{ text: string; emphasize: boolean }> = [];

      if (before) replacement.push({ text: before, emphasize: false });
      replacement.push({ text: phrase, emphasize: true });
      if (after) replacement.push({ text: after, emphasize: false });

      parts.splice(i, 1, ...replacement);
      i += replacement.length - 1;
    }
  }

  return parts.map((segment, index) =>
    segment.emphasize ? (
      <strong key={index} className="font-semibold text-foreground">
        {segment.text}
      </strong>
    ) : (
      <span key={index}>{segment.text}</span>
    )
  );
}

export function Experience() {
  return (
    <Section id="experience" className="border-b border-border bg-background">
      <Container>
        <SectionHeader
          label="02 / Experience"
          title="Work Experience"
          description="Internship experience across full-stack healthcare AI workflows, AWS deployment automation, and web development."
        />

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          className="relative"
        >
          {/* Vertical Timeline Rail */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[11px] top-3 bottom-3 w-px bg-gradient-to-b from-accent/60 via-border to-transparent"
          />

          <div className="space-y-8 md:space-y-10">
            {experiences.map((job, idx) => {
              const isMostRecent = idx === 0;
              const standardBullets = job.featuredAchievement
                ? job.description.slice(0, -1)
                : job.description;
              const spotlightBullet = job.featuredAchievement
                ? job.description[job.description.length - 1]
                : null;

              return (
                <motion.article
                  key={job.id}
                  variants={fadeIn}
                  className="relative md:pl-12 group"
                >
                  {/* Timeline Node */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "hidden md:flex absolute left-0 top-7 h-6 w-6 items-center justify-center rounded-full border bg-background transition-colors duration-300",
                      isMostRecent
                        ? "border-accent shadow-[0_0_16px_rgba(59,130,246,0.45)]"
                        : "border-border group-hover:border-border-strong"
                    )}
                  >
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        isMostRecent ? "bg-accent" : "bg-muted-foreground/60"
                      )}
                    />
                  </div>

                  <div className="rounded-2xl border border-border bg-surface transition-colors duration-300 hover:border-border-strong overflow-hidden">
                    {/* Top Metadata Bar */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/80 bg-background/40 px-6 py-5 md:px-8">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                        {job.logo && (
                          <LogoContainer
                            src={job.logo}
                            alt={`${job.company} logo`}
                            surface={job.logoSurface}
                            wide={job.logoWide}
                          />
                        )}

                        <div>
                          <h3 className="font-heading text-xl md:text-[22px] font-semibold tracking-tight text-foreground">
                            {job.role}
                          </h3>

                          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                            <span className="font-medium text-foreground/90">
                              {job.company}
                            </span>
                            <span aria-hidden="true" className="text-border-strong">
                              /
                            </span>
                            <span className="inline-flex items-center gap-1.5 font-mono text-[12px]">
                              <MapPin aria-hidden="true" size={12} className="text-muted-foreground/70" />
                              {job.location}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0 flex items-center gap-2 self-start sm:self-center">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-[12px] text-muted-foreground">
                          <Calendar aria-hidden="true" size={12} className="text-accent-soft" />
                          {job.dateRange}
                        </span>
                      </div>
                    </div>

                    {/* Key Metrics Strip (for Mevreon.ai verified metrics) */}
                    {job.metrics && job.metrics.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-b border-border/80 bg-background/25 divide-y sm:divide-y-0 sm:divide-x divide-border/70">
                        {job.metrics.map((metric) => (
                          <div key={metric.label} className="px-5 py-3.5">
                            <span className="block font-heading text-lg font-semibold tracking-tight text-foreground">
                              {metric.value}
                            </span>
                            <span className="block text-[11.5px] font-mono text-muted-foreground mt-0.5 leading-snug">
                              {metric.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Description, Automation Highlight & Skills */}
                    <div className="p-6 md:p-8 space-y-6">
                      <ul className="space-y-3.5">
                        {standardBullets.map((point, pointIdx) => (
                          <li
                            key={pointIdx}
                            className="flex items-start gap-3.5 text-[15px] md:text-[15.5px] leading-[1.7] text-muted-foreground"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[10px] h-1.5 w-1.5 rounded-full bg-accent/70 shrink-0"
                            />
                            <span className="text-foreground/85">
                              {renderWithMetricEmphasis(point)}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {/* Highlighted 5th Achievement: Linux systemd Automation & AWS Cost Optimization */}
                      {job.featuredAchievement && spotlightBullet && (
                        <div className="rounded-xl border border-accent/30 bg-accent/[0.06] p-5 space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-accent-soft font-medium">
                              <Terminal aria-hidden="true" size={13} />
                              {job.featuredAchievement.tag}
                            </span>
                            <span className="font-mono text-[11px] text-foreground/80">
                              Linux systemd · EC2 Cost Optimization
                            </span>
                          </div>
                          <p className="text-[15px] leading-[1.7] text-foreground/90">
                            {renderWithMetricEmphasis(spotlightBullet)}
                          </p>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-border/70">
                        <div className="flex flex-wrap gap-2">
                          {job.skills.map((skill) => (
                            <Badge key={skill} variant="subtle">
                              {skill}
                            </Badge>
                          ))}
                        </div>

                        {job.relatedCaseStudySlug ? (
                          <Link
                            href={`/projects/${job.relatedCaseStudySlug}`}
                            className="inline-flex items-center gap-1.5 font-mono text-[12px] text-accent-soft hover:text-foreground transition-colors group/link"
                          >
                            <span>Segmentation-Demo &amp; Medical Imaging Case Study</span>
                            <ArrowRight
                              aria-hidden="true"
                              size={13}
                              className="transition-transform group-hover/link:translate-x-0.5"
                            />
                          </Link>
                        ) : (
                          <span className="hidden sm:inline font-mono text-[11px] text-muted-foreground/50">
                            0{idx + 1} / 0{experiences.length}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
