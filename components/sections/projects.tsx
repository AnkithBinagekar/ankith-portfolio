"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ExternalLink,
  Check,
  Monitor,
  Briefcase,
  Cpu,
  AlertTriangle,
  Archive,
  ArrowUpRight,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Container, Section } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui";
import { ProjectVisual } from "@/components/ui/project-visuals";
import { useInterface } from "@/components/providers/interface-provider";
import { easeOutExpo, fadeIn, viewportConfig } from "@/config/animations";
import {
  projects,
  additionalProjects,
  PROJECT_FILTER_CATEGORIES,
  type Project,
  type ProjectFilterCategory,
} from "@/data/projects";
import { cn } from "@/lib/utils";

function ProjectActions({ project }: { project: Project }) {
  const { setActiveLabSystemId } = useInterface();

  return (
    <div className="flex flex-wrap items-center gap-2.5 pt-2">
      <Button asChild variant="primary" size="sm" className="group/btn">
        <Link href={`/projects/${project.slug}`}>
          Case Study
          <ArrowRight
            aria-hidden="true"
            size={14}
            className="transition-transform duration-200 group-hover/btn:translate-x-1"
          />
        </Link>
      </Button>

      {project.github && (
        <Button asChild variant="secondary" size="sm">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title} GitHub repository (opens in a new tab)`}
          >
            <FaGithub aria-hidden="true" size={14} />
            GitHub
          </a>
        </Button>
      )}

      {project.live && (
        <Button asChild variant="outline" size="sm">
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title} live demo (opens in a new tab)`}
          >
            <ExternalLink aria-hidden="true" size={13} className="text-accent-soft" />
            Live Demo
          </a>
        </Button>
      )}

      {project.labSystemId && (
        <a
          href="#engineering-lab"
          onClick={() => setActiveLabSystemId(project.labSystemId!)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg font-mono text-[11.5px] text-violet-soft hover:text-foreground hover:bg-violet/10 transition-colors"
        >
          <Cpu aria-hidden="true" size={12} />
          Lab View
        </a>
      )}
    </div>
  );
}

function ProjectCard({
  project,
  index,
  wide = false,
}: {
  project: Project;
  index: number;
  wide?: boolean;
}) {
  const isProfessional = project.category === "professional";
  const isDesktop = project.platform.toLowerCase().includes("desktop");
  const isHackathon = project.filterCategories.includes("Hackathon Projects");
  const numberLabel = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease: easeOutExpo }}
      className={cn(
        "group rounded-2xl border border-border bg-surface overflow-hidden glow-border-hover flex flex-col",
        wide && "lg:col-span-2"
      )}
    >
      {/* Top Specification Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 bg-background/55 px-5 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-accent-soft">
            {numberLabel} / {isProfessional ? "Internship Work" : project.featured ? "Featured" : "Project"}
          </span>
          <span aria-hidden="true" className="text-border-strong">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
            {isProfessional && <Briefcase aria-hidden="true" size={11} className="text-violet-soft" />}
            {isDesktop && <Monitor aria-hidden="true" size={11} className="text-accent-soft" />}
            {project.affiliation
              ? `${project.platform} (${project.affiliation})`
              : project.platform}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {isHackathon && (
            <span className="rounded-md border border-violet/35 bg-violet/10 px-2 py-0.5 font-mono text-[10px] text-violet-soft">
              Hackathon
            </span>
          )}
          {project.context && !isHackathon && !isProfessional && (
            <span className="hidden sm:inline font-mono text-[10.5px] text-muted-foreground/85">
              {project.context}
            </span>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live
            </a>
          )}
        </div>
      </div>

      {/* Main Content Layout: Split for Wide Featured Cards, Stacked for Standard Cards */}
      <div
        className={cn(
          "flex-1 grid grid-cols-1",
          wide && "lg:grid-cols-12"
        )}
      >
        {/* Visual Container */}
        <div
          className={cn(
            "bg-[#09090B] p-4 sm:p-6 flex flex-col justify-center border-b border-border/80",
            wide && "lg:col-span-6 lg:border-b-0 lg:border-r"
          )}
        >
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`View ${project.title} case study`}
            className="block"
          >
            {project.visualType ? (
              <ProjectVisual type={project.visualType} compact />
            ) : (
              project.thumbnail && (
                <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-border/90 bg-background shadow-2xl">
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    sizes={wide ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 100vw, 48vw"}
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              )
            )}
          </Link>
          <p className="mt-3 font-mono text-[11px] text-muted-foreground/80 line-clamp-2">
            {project.heroImagePlaceholder}
          </p>
        </div>

        {/* Project Dossier */}
        <div
          className={cn(
            "p-6 sm:p-7 flex flex-col justify-between gap-5",
            wide && "lg:col-span-6"
          )}
        >
          <div className="space-y-4">
            <div>
              {project.context && (
                <span className="block font-mono text-[10.5px] uppercase tracking-[0.14em] text-violet-soft mb-1.5">
                  {project.context}
                </span>
              )}
              <h3 className="font-heading text-xl sm:text-2xl font-semibold tracking-tight text-foreground leading-snug">
                <Link
                  href={`/projects/${project.slug}`}
                  className="hover:text-accent-soft transition-colors"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">
                {project.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant={project.featured ? "accent" : "subtle"}>
                  {tech}
                </Badge>
              ))}
            </div>

            <ul className="space-y-2 pt-2 border-t border-border/70">
              {project.highlights.slice(0, 3).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[13.5px] leading-relaxed text-foreground/85"
                >
                  <Check
                    aria-hidden="true"
                    size={14}
                    className="mt-1 text-accent-soft shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {project.limitations && project.limitations.length > 0 && (
              <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.05] px-3.5 py-2.5 flex items-start gap-2.5">
                <AlertTriangle
                  aria-hidden="true"
                  size={14}
                  className="text-amber-400 mt-0.5 shrink-0"
                />
                <p className="text-[12px] leading-relaxed text-muted-foreground">
                  <strong className="text-foreground/90 font-medium">Scope Note:</strong>{" "}
                  {project.limitations[0]}
                </p>
              </div>
            )}
          </div>

          <ProjectActions project={project} />
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilterCategory>("All Projects");

  const filteredProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter((project) =>
          project.filterCategories.includes(activeFilter)
        );

  const personalFiltered = filteredProjects.filter(
    (p) => p.category === "personal"
  );
  const professionalFiltered = filteredProjects.filter(
    (p) => p.category === "professional"
  );

  const countForCategory = (cat: ProjectFilterCategory) =>
    cat === "All Projects"
      ? projects.length
      : projects.filter((p) => p.filterCategories.includes(cat)).length;

  return (
    <Section id="projects" className="border-b border-border bg-background relative">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            label="03 / Project Explorer"
            title="Engineering Projects & Systems"
            description="Filter across AI/ML pipelines, full-stack platforms, backend systems, hackathon builds, desktop vision apps, and professional internship work."
            className="mb-0"
          />
          <span className="font-mono text-[12px] text-muted-foreground shrink-0">
            Showing {filteredProjects.length} of {projects.length} Systems
          </span>
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap items-center gap-2 pb-6 border-b border-border/80"
        >
          {PROJECT_FILTER_CATEGORIES.map((category) => {
            const isSelected = activeFilter === category;
            const count = countForCategory(category);
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(category)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-all duration-200 cursor-pointer",
                  isSelected
                    ? "border-accent/60 bg-accent/15 text-foreground shadow-[0_0_20px_-8px_rgba(59,130,246,0.55)]"
                    : "border-border bg-surface/70 text-muted-foreground hover:border-border-strong hover:text-foreground"
                )}
              >
                <span>{category}</span>
                <span
                  className={cn(
                    "font-mono text-[10.5px] px-1.5 py-0.2 rounded-full",
                    isSelected
                      ? "bg-accent/25 text-accent-soft"
                      : "bg-background text-muted-foreground/75"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Personal & Hackathon Projects Grid */}
        {personalFiltered.length > 0 && (
          <motion.div
            layout
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {personalFiltered.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  wide={idx === 0 && activeFilter === "All Projects"}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Clearly Separated Professional Internship Engineering Work */}
        {professionalFiltered.length > 0 && (
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={viewportConfig}
            variants={fadeIn}
            className={cn(
              personalFiltered.length > 0 && "mt-16 pt-12 border-t border-border"
            )}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-violet-soft">
                <Briefcase aria-hidden="true" size={13} />
                <span>Professional Engineering Work — Mevreon.ai</span>
              </div>
              <span className="font-mono text-[11.5px] text-muted-foreground/80">
                Internship engineering contributions · Separate from personal projects
              </span>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {professionalFiltered.map((study, idx) => (
                <ProjectCard
                  key={study.id}
                  project={study}
                  index={personalFiltered.length + idx}
                  wide
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* Compact Additional Projects Archive */}
        {activeFilter === "All Projects" && additionalProjects.length > 0 && (
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={viewportConfig}
            variants={fadeIn}
            className="mt-16 pt-10 border-t border-border/80"
          >
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                <Archive aria-hidden="true" size={13} className="text-accent-soft" />
                <span>Additional Projects Archive</span>
              </div>
              <span className="font-mono text-[11px] text-muted-foreground/70">
                Earlier &amp; academic web builds
              </span>
            </div>

            <div className="rounded-2xl border border-border bg-surface/60 divide-y divide-border/80 overflow-hidden">
              {additionalProjects.map((item) => (
                <a
                  key={item.name}
                  href={item.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${item.name} GitHub repository (opens in a new tab)`}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4 transition-colors hover:bg-surface-elevated/80"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-heading text-[15.5px] font-semibold text-foreground group-hover:text-accent-soft transition-colors">
                        {item.name}
                      </span>
                      <span className="font-mono text-[10.5px] text-muted-foreground/75">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-[13.5px] text-muted-foreground">
                      {item.summary}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="flex flex-wrap gap-1.5">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-border/80 bg-background px-2 py-0.5 font-mono text-[10.5px] text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      size={15}
                      className="text-muted-foreground group-hover:text-accent-soft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </Container>
    </Section>
  );
}
