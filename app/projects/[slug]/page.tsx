import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  GitCommitHorizontal,
  CheckCircle2,
  AlertTriangle,
  Scale,
  Target,
  Layers,
  ChevronRight,
  Monitor,
  Briefcase,
  Cpu,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "@/data/projects";
import { Container } from "@/components/ui/container";
import { H1, H2, Text } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectVisual } from "@/components/ui/project-visuals";
import { absoluteUrl, serializeJsonLd, siteConfig } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: false },
    };
  }

  const url = `/projects/${project.slug}`;
  const title = `${project.title} | ${siteConfig.name}`;

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: siteConfig.name,
      title,
      description: project.description,
    },
    twitter: {
      card: "summary",
      title,
      description: project.description,
    },
  };
}

function parseArchitectureFlow(raw: string): {
  label: string;
  steps: string[];
} {
  const colonIdx = raw.indexOf(":");
  const label =
    colonIdx > -1 ? raw.slice(0, colonIdx).trim() : "Architecture Flow";
  const flowText = colonIdx > -1 ? raw.slice(colonIdx + 1).trim() : raw;
  const steps = flowText
    .split("->")
    .map((step) => step.trim())
    .filter(Boolean);

  return { label, steps };
}

export default async function EngineeringCaseStudy({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) return notFound();

  const nextProject = project.nextProjectSlug
    ? projects.find((p) => p.slug === project.nextProjectSlug)
    : null;

  const isProfessionalWork = project.category === "professional";
  const isDesktopApp = project.platform.toLowerCase().includes("desktop");

  const architectureFlow = parseArchitectureFlow(
    project.architectureDiagramPlaceholder
  );

  const docSections = [
    { id: "overview", label: "Overview" },
    { id: "architecture", label: "Architecture" },
    { id: "implementation", label: "Implementation" },
    { id: "results", label: "Results" },
    { id: "stack", label: "Tech Stack" },
  ];

  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: isProfessionalWork ? "Experience" : "Projects",
        item: absoluteUrl(isProfessionalWork ? "/#experience" : "/#projects"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: absoluteUrl(`/projects/${project.slug}`),
      },
    ],
  };

  return (
    <div className="bg-background min-h-screen pt-12 pb-24 relative font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbStructuredData),
        }}
      />

      {/* Top Case Study Hero */}
      <div className="border-b border-border pb-12 mb-16">
        <Container>
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <Link
              href={isProfessionalWork ? "/#experience" : "/#projects"}
              className="inline-flex items-center gap-2 text-[13.5px] font-mono text-muted-foreground hover:text-foreground transition-colors group"
            >
              <ArrowLeft
                aria-hidden="true"
                size={15}
                className="transition-transform group-hover:-translate-x-1"
              />
              {isProfessionalWork ? "Back to Experience" : "Back to Projects"}
            </Link>

            <span className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1 font-mono text-[11.5px] text-accent-soft">
              {isProfessionalWork ? (
                <Briefcase aria-hidden="true" size={12} />
              ) : isDesktopApp ? (
                <Monitor aria-hidden="true" size={12} />
              ) : null}
              {project.affiliation
                ? `${project.platform} · ${project.affiliation}`
                : project.context
                  ? `${project.platform} · ${project.context}`
                  : project.platform}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech) => (
              <Badge key={tech} variant="accent">
                {tech}
              </Badge>
            ))}
          </div>

          <H1 className="mb-5 text-4xl sm:text-5xl lg:text-6xl">
            {project.title}
          </H1>

          <Text muted className="text-lg md:text-xl max-w-3xl mb-8">
            {project.description}
          </Text>

          {isProfessionalWork && project.affiliation && (
            <div className="mb-8 max-w-3xl rounded-xl border border-violet/30 bg-violet/[0.06] px-5 py-4 text-[13.5px] leading-relaxed text-muted-foreground">
              <strong className="font-semibold text-foreground">
                Company Attribution:
              </strong>{" "}
              This case study documents engineering contributions completed
              during my AI &amp; Full-Stack Developer Internship at{" "}
              <span className="text-foreground font-medium">
                {project.affiliation}
              </span>
              . Details focus on architecture, deployment automation, and public
              benchmark workflows without exposing proprietary code or
              confidential patient information.
            </div>
          )}

          {project.limitations && project.limitations.length > 0 && (
            <div className="mb-8 max-w-3xl rounded-xl border border-amber-500/25 bg-amber-500/[0.06] px-5 py-4 space-y-2">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-amber-300 font-medium">
                <AlertTriangle aria-hidden="true" size={13} />
                Documented Scope &amp; Limitations
              </span>
              <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
                {project.limitations.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            {project.github && (
              <Button asChild variant="primary" size="md">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} repository (opens in a new tab)`}
                >
                  <FaGithub aria-hidden="true" size={16} />
                  View Repository
                </a>
              </Button>
            )}
            {project.live && (
              <Button asChild variant="secondary" size="md">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} live demo (opens in a new tab)`}
                >
                  <ExternalLink aria-hidden="true" size={15} className="text-accent-soft" />
                  Live Demo
                </a>
              </Button>
            )}
            {project.labSystemId && (
              <Button asChild variant="outline" size="md">
                <Link href="/#engineering-lab">
                  <Cpu aria-hidden="true" size={15} className="text-violet-soft" />
                  Inspect in Engineering Lab
                </Link>
              </Button>
            )}
          </div>
        </Container>
      </div>

      {/* Main Documentation Grid */}
      <Container className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start relative">
        <aside className="hidden lg:flex flex-col sticky top-28 w-48 shrink-0">
          <span className="text-[11px] font-mono font-medium text-muted-foreground uppercase tracking-[0.18em] mb-4">
            Contents
          </span>
          <nav
            aria-label="Case study contents"
            className="space-y-2.5 border-l border-border pl-4"
          >
            {docSections.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="flex items-center gap-2.5 text-[13.5px] font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="font-mono text-[10px] text-muted-foreground/60">
                  0{idx + 1}
                </span>
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        <article className="flex-1 min-w-0 max-w-3xl space-y-20">
          {/* Overview */}
          <section id="overview" className="scroll-mt-28 space-y-10">
            <figure className="rounded-2xl border border-border bg-surface p-3 sm:p-4 overflow-hidden">
              {project.visualType ? (
                <ProjectVisual type={project.visualType} />
              ) : (
                project.thumbnail && (
                  <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-border/80 bg-background">
                    <Image
                      src={project.thumbnail}
                      alt={project.title}
                      fill
                      preload
                      sizes="(max-width: 1024px) 100vw, 768px"
                      className="object-cover object-top"
                    />
                  </div>
                )
              )}
              <figcaption className="mt-3 px-1 font-mono text-[12px] text-muted-foreground">
                {project.heroImagePlaceholder}
              </figcaption>
            </figure>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-border bg-surface p-6 space-y-3">
                <h3 className="text-[12px] font-mono tracking-[0.16em] text-muted-foreground uppercase font-medium flex items-center gap-2">
                  <Target aria-hidden="true" size={15} className="text-accent-soft" />
                  The Problem
                </h3>
                <Text className="text-[15px] text-foreground/85 leading-[1.7]">
                  {project.documentation.problem}
                </Text>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-6 space-y-3">
                <h3 className="text-[12px] font-mono tracking-[0.16em] text-accent-soft uppercase font-medium flex items-center gap-2">
                  <CheckCircle2 aria-hidden="true" size={15} className="text-accent-soft" />
                  The Solution
                </h3>
                <Text className="text-[15px] text-foreground/85 leading-[1.7]">
                  {project.documentation.solution}
                </Text>
              </div>
            </div>
          </section>

          {/* System Architecture */}
          <section id="architecture" className="scroll-mt-28 space-y-6">
            <H2 className="border-b border-border pb-4 text-2xl sm:text-3xl">
              System Architecture
            </H2>

            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-accent-soft">
                  <Layers aria-hidden="true" size={14} />
                  {architectureFlow.label}
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {architectureFlow.steps.length} Stages
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {architectureFlow.steps.map((step, idx) => (
                  <div key={step} className="flex items-center gap-2.5">
                    <div className="rounded-xl border border-border-strong/70 bg-background px-4 py-2.5">
                      <span className="block font-mono text-[10px] text-muted-foreground/70 mb-0.5">
                        0{idx + 1}
                      </span>
                      <span className="font-mono text-[13px] font-medium text-foreground">
                        {step}
                      </span>
                    </div>
                    {idx < architectureFlow.steps.length - 1 && (
                      <ChevronRight
                        aria-hidden="true"
                        size={16}
                        className="text-accent-soft shrink-0"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Implementation & Trade-offs */}
          <section id="implementation" className="scroll-mt-28 space-y-10">
            <H2 className="border-b border-border pb-4 text-2xl sm:text-3xl">
              Implementation &amp; Trade-offs
            </H2>

            <div className="space-y-4">
              <h3 className="font-heading text-lg font-semibold text-foreground flex items-center gap-2.5">
                <GitCommitHorizontal
                  aria-hidden="true"
                  size={18}
                  className="text-accent-soft"
                />
                Technical Decisions
              </h3>
              <ul className="space-y-3">
                {project.documentation.technicalDecisions.map((decision, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-4 p-5 rounded-xl border border-border bg-surface"
                  >
                    <span className="font-mono text-[11px] text-accent-soft mt-1 shrink-0">
                      0{idx + 1}
                    </span>
                    <Text className="text-[15px] text-foreground/85 leading-[1.7]">
                      {decision}
                    </Text>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-heading text-lg font-semibold text-foreground flex items-center gap-2.5">
                <AlertTriangle
                  aria-hidden="true"
                  size={17}
                  className="text-amber-400"
                />
                Engineering Challenges
              </h3>
              <div className="relative border-l border-border pl-6 ml-2 space-y-5">
                {project.documentation.challenges.map((challenge, idx) => (
                  <div key={idx} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] top-2.5 h-2 w-2 rounded-full bg-amber-400/80"
                    />
                    <Text className="text-[15px] text-muted-foreground leading-[1.7]">
                      {challenge}
                    </Text>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-heading text-lg font-semibold text-foreground flex items-center gap-2.5">
                <Scale aria-hidden="true" size={17} className="text-accent-soft" />
                Trade-offs
              </h3>
              <div className="space-y-3">
                {project.documentation.tradeOffs.map((tradeoff, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl border border-accent/25 bg-accent/[0.06]"
                  >
                    <Text className="text-[15px] text-foreground/90 leading-[1.7]">
                      {tradeoff}
                    </Text>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Results */}
          <section id="results" className="scroll-mt-28 space-y-6">
            <H2 className="border-b border-border pb-4 text-2xl sm:text-3xl">
              Results
            </H2>
            <ul className="space-y-3">
              {project.documentation.results.map((result, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3.5 rounded-xl border border-border bg-surface p-4"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    size={18}
                    className="text-emerald-400 mt-0.5 shrink-0"
                  />
                  <Text className="text-[15.5px] text-foreground font-medium">
                    {result}
                  </Text>
                </li>
              ))}
            </ul>
          </section>

          {/* Technical Stack */}
          <section id="stack" className="scroll-mt-28 space-y-6">
            <H2 className="border-b border-border pb-4 text-2xl sm:text-3xl">
              Technical Stack
            </H2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.detailedTechStack.map((stack) => (
                <div
                  key={stack.category}
                  className="rounded-xl border border-border bg-surface p-5 space-y-3"
                >
                  <h3 className="text-[11.5px] font-mono uppercase tracking-[0.16em] text-accent-soft font-medium">
                    {stack.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {stack.items.map((item) => (
                      <Badge key={item} variant="subtle">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Next Case Study / Return */}
          <div className="pt-12 border-t border-border">
            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-6 sm:p-8 transition-colors hover:border-border-strong hover:bg-surface-elevated"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground block mb-2">
                    Next Case Study
                  </span>
                  <span className="font-heading text-2xl sm:text-3xl font-semibold text-foreground group-hover:text-accent-soft transition-colors">
                    {nextProject.title}
                  </span>
                </div>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-foreground group-hover:border-accent/50 group-hover:text-accent-soft transition-all shrink-0">
                  <ArrowRight
                    aria-hidden="true"
                    size={18}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            ) : (
              <Link
                href={isProfessionalWork ? "/#experience" : "/#projects"}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-6 sm:p-8 transition-colors hover:border-border-strong hover:bg-surface-elevated"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground block mb-2">
                    Portfolio
                  </span>
                  <span className="font-heading text-xl sm:text-2xl font-semibold text-foreground group-hover:text-accent-soft transition-colors">
                    {isProfessionalWork
                      ? "Back to Work Experience"
                      : "Back to All Projects"}
                  </span>
                </div>
                <ArrowLeft
                  aria-hidden="true"
                  size={18}
                  className="text-muted-foreground group-hover:text-accent-soft transition-transform group-hover:-translate-x-1"
                />
              </Link>
            )}
          </div>
        </article>
      </Container>
    </div>
  );
}
