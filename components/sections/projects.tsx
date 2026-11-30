"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink, Check, Monitor, Briefcase } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Container, Section } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GestureSyncVisual, SectionHeader } from "@/components/ui";
import { fadeIn, viewportConfig } from "@/config/animations";
import {
  personalProjects,
  professionalCaseStudies,
  type Project,
} from "@/data/projects";

function ProjectActions({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      <Button asChild variant="primary" size="md" className="group/btn">
        <Link href={`/projects/${project.slug}`}>
          Read Case Study
          <ArrowRight
            aria-hidden="true"
            size={15}
            className="transition-transform duration-200 group-hover/btn:translate-x-1"
          />
        </Link>
      </Button>

      {project.github && (
        <Button asChild variant="secondary" size="md">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title} GitHub repository (opens in a new tab)`}
          >
            <FaGithub aria-hidden="true" size={15} />
            GitHub
          </a>
        </Button>
      )}

      {project.live && (
        <Button asChild variant="outline" size="md">
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title} live demo (opens in a new tab)`}
          >
            <ExternalLink aria-hidden="true" size={14} className="text-accent-soft" />
            Live Demo
          </a>
        </Button>
      )}
    </div>
  );
}

function ProblemSolutionGrid({ project }: { project: Project }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-border/70">
      <div className="space-y-1.5">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          Problem
        </span>
        <p className="text-[13.5px] leading-[1.65] text-muted-foreground">
          {project.documentation.problem}
        </p>
      </div>
      <div className="space-y-1.5">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-soft">
          Solution
        </span>
        <p className="text-[13.5px] leading-[1.65] text-foreground/85">
          {project.documentation.solution}
        </p>
      </div>
    </div>
  );
}

function ContributionsList({ highlights }: { highlights: string[] }) {
  return (
    <div className="space-y-2.5">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
        Key Contributions
      </span>
      <ul className="space-y-2">
        {highlights.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2.5 text-[14px] leading-relaxed text-foreground/85"
          >
            <Check
              aria-hidden="true"
              size={15}
              className="mt-1 text-accent-soft shrink-0"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Projects() {
  const [flagship, secondProject, thirdProject] = personalProjects;

  return (
    <Section id="projects" className="border-b border-border bg-background">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <SectionHeader
            label="04 / Selected Work"
            title="Featured Projects"
            description="Independent web, desktop, and AI engineering projects spanning RAG pipelines, real-time computer vision, and full-stack MERN applications."
            className="mb-0"
          />
          <span className="font-mono text-[12px] text-muted-foreground shrink-0">
            0{personalProjects.length} Personal Projects
          </span>
        </div>

        <div className="space-y-12 lg:space-y-16">
          {/* Project 01 — AI-Based Resume Analyzer (Flagship Asymmetric Showcase) */}
          {flagship && (
            <motion.article
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              variants={fadeIn}
              className="group rounded-2xl border border-border bg-surface overflow-hidden transition-colors duration-300 hover:border-border-strong"
            >
              {/* Top Spec Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 bg-background/50 px-6 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent-soft">
                    01 / Flagship Project
                  </span>
                  <span aria-hidden="true" className="text-border-strong">
                    ·
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {flagship.platform}
                  </span>
                </div>
                {flagship.live && (
                  <a
                    href={flagship.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Live Deployment
                    <ExternalLink aria-hidden="true" size={11} />
                  </a>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Large Framed Screenshot */}
                <div className="lg:col-span-7 bg-[#09090B] p-5 sm:p-7 lg:p-8 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-border/80">
                  {flagship.thumbnail && (
                    <Link
                      href={`/projects/${flagship.slug}`}
                      aria-label={`View ${flagship.title} case study`}
                      className="block relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-border/90 bg-background shadow-2xl"
                    >
                      <Image
                        src={flagship.thumbnail}
                        alt={flagship.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </Link>
                  )}
                  <p className="mt-3.5 font-mono text-[11.5px] text-muted-foreground/80">
                    {flagship.heroImagePlaceholder}
                  </p>
                </div>

                {/* Editorial Dossier */}
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <div>
                      <h3 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                        <Link
                          href={`/projects/${flagship.slug}`}
                          className="hover:text-accent-soft transition-colors"
                        >
                          {flagship.title}
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
                        {flagship.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {flagship.technologies.map((tech) => (
                        <Badge key={tech} variant="accent">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <ContributionsList highlights={flagship.highlights} />
                  </div>

                  <ProjectActions project={flagship} />
                </div>
              </div>

              {/* Bottom Problem & Solution Bar */}
              <div className="border-t border-border/80 bg-background/30 px-6 py-6 sm:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      Problem
                    </span>
                    <p className="text-[14px] leading-[1.7] text-muted-foreground">
                      {flagship.documentation.problem}
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-soft">
                      Solution
                    </span>
                    <p className="text-[14px] leading-[1.7] text-foreground/85">
                      {flagship.documentation.solution}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          )}

          {/* Project 02 — GestureSync (Reversed Asymmetric Desktop Application Showcase) */}
          {secondProject && (
            <motion.article
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              variants={fadeIn}
              className="group rounded-2xl border border-border bg-surface overflow-hidden transition-colors duration-300 hover:border-border-strong"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Editorial Dossier Left */}
                <div className="order-2 lg:order-1 lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-r border-border/80">
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-soft">
                        02 / Case Study
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent-soft">
                        <Monitor aria-hidden="true" size={11} />
                        {secondProject.platform}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-heading text-2xl sm:text-[28px] font-semibold tracking-tight text-foreground">
                        <Link
                          href={`/projects/${secondProject.slug}`}
                          className="hover:text-accent-soft transition-colors"
                        >
                          {secondProject.title}
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
                        {secondProject.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {secondProject.technologies.map((tech) => (
                        <Badge key={tech} variant="subtle">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <ProblemSolutionGrid project={secondProject} />

                    <ContributionsList highlights={secondProject.highlights} />
                  </div>

                  <ProjectActions project={secondProject} />
                </div>

                {/* Technical Desktop Vision Architecture Visual Right */}
                <div className="order-1 lg:order-2 lg:col-span-6 bg-[#09090B] p-5 sm:p-7 lg:p-8 flex flex-col justify-center">
                  <Link
                    href={`/projects/${secondProject.slug}`}
                    aria-label={`View ${secondProject.title} case study`}
                    className="block transition-transform duration-300 group-hover:scale-[1.01]"
                  >
                    {secondProject.visualType === "gesturesync-architecture" ? (
                      <GestureSyncVisual compact />
                    ) : (
                      secondProject.thumbnail && (
                        <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-border/90 bg-background shadow-2xl">
                          <Image
                            src={secondProject.thumbnail}
                            alt={secondProject.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                        </div>
                      )
                    )}
                  </Link>
                  <p className="mt-3.5 font-mono text-[11.5px] text-muted-foreground/80">
                    {secondProject.heroImagePlaceholder}
                  </p>
                </div>
              </div>
            </motion.article>
          )}

          {/* Project 03 — LivingLink (Widescreen Gallery Showcase) */}
          {thirdProject && (
            <motion.article
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              variants={fadeIn}
              className="group rounded-2xl border border-border bg-surface overflow-hidden transition-colors duration-300 hover:border-border-strong"
            >
              {/* Widescreen Visual Frame */}
              <div className="bg-[#09090B] p-5 sm:p-7 lg:p-8 border-b border-border/80">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-soft">
                    03 / Case Study
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {thirdProject.platform}
                  </span>
                </div>

                {thirdProject.thumbnail && (
                  <Link
                    href={`/projects/${thirdProject.slug}`}
                    aria-label={`View ${thirdProject.title} case study`}
                    className="block relative w-full aspect-[16/9] max-h-[440px] rounded-xl overflow-hidden border border-border/90 bg-surface shadow-2xl"
                  >
                    <Image
                      src={thirdProject.thumbnail}
                      alt={thirdProject.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 1100px"
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                    />
                  </Link>
                )}
              </div>

              {/* 2-Column Structured Dossier */}
              <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <h3 className="font-heading text-2xl sm:text-[28px] font-semibold tracking-tight text-foreground">
                      <Link
                        href={`/projects/${thirdProject.slug}`}
                        className="hover:text-accent-soft transition-colors"
                      >
                        {thirdProject.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">
                      {thirdProject.description}
                    </p>
                  </div>

                  <ProblemSolutionGrid project={thirdProject} />
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between gap-6 lg:border-l lg:border-border/70 lg:pl-8">
                  <div className="space-y-5">
                    <div className="flex flex-wrap gap-2">
                      {thirdProject.technologies.map((tech) => (
                        <Badge key={tech} variant="subtle">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <ContributionsList highlights={thirdProject.highlights} />
                  </div>

                  <ProjectActions project={thirdProject} />
                </div>
              </div>
            </motion.article>
          )}
        </div>

        {/* Clearly Distinguished Professional Internship Engineering Case Study */}
        {professionalCaseStudies.length > 0 && (
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={viewportConfig}
            variants={fadeIn}
            className="mt-16 pt-12 border-t border-border"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                <Briefcase aria-hidden="true" size={13} className="text-accent-soft" />
                <span>Internship Engineering Case Study</span>
              </div>
              <span className="font-mono text-[11.5px] text-muted-foreground/80">
                Company work contributed during internship · Distinct from personal projects
              </span>
            </div>

            <div className="space-y-6">
              {professionalCaseStudies.map((study) => (
                <article
                  key={study.id}
                  className="group rounded-2xl border border-border bg-surface/70 overflow-hidden transition-colors hover:border-border-strong"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 items-center">
                    {study.thumbnail && (
                      <div className="md:col-span-4 bg-[#09090B] p-4 sm:p-5 border-b md:border-b-0 md:border-r border-border/80">
                        <Link
                          href={`/projects/${study.slug}`}
                          aria-label={`View ${study.title} engineering case study`}
                          className="block relative w-full aspect-[16/10] rounded-lg overflow-hidden border border-border/80 bg-background"
                        >
                          <Image
                            src={study.thumbnail}
                            alt={study.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                        </Link>
                      </div>
                    )}

                    <div className="md:col-span-8 p-6 sm:p-7 flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <Badge variant="accent">
                            {study.affiliation
                              ? `Internship Work · ${study.affiliation}`
                              : study.platform}
                          </Badge>
                        </div>

                        <h3 className="font-heading text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                          <Link
                            href={`/projects/${study.slug}`}
                            className="hover:text-accent-soft transition-colors"
                          >
                            {study.title}
                          </Link>
                        </h3>

                        <p className="text-[14.5px] leading-relaxed text-muted-foreground">
                          {study.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {study.technologies.map((tech) => (
                            <Badge key={tech} variant="subtle">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border/70">
                        <Link
                          href={`/projects/${study.slug}`}
                          className="inline-flex items-center gap-2 text-[14px] font-medium text-foreground hover:text-accent-soft transition-colors group/link"
                        >
                          Read Internship Case Study
                          <ArrowRight
                            aria-hidden="true"
                            size={15}
                            className="transition-transform group-hover/link:translate-x-1"
                          />
                        </Link>
                        <Link
                          href="/#experience"
                          className="font-mono text-[11.5px] text-muted-foreground hover:text-foreground transition-colors"
                        >
                          View Mevreon.ai Role ↑
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        )}
      </Container>
    </Section>
  );
}
