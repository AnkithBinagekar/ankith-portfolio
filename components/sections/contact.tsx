"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Download, ArrowUpRight, Copy, Check } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Container, Section } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { H2, Text } from "@/components/ui/typography";
import { fadeIn, viewportConfig } from "@/config/animations";
import { socials } from "@/data/socials";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback gracefully if clipboard API is unavailable
    }
  };

  return (
    <Section id="contact" className="relative bg-background overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-engineering-grid [mask-image:radial-gradient(ellipse_70%_70%_at_50%_100%,#000_55%,transparent_100%)]"
      />

      <Container className="relative z-10">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          variants={fadeIn}
          className="rounded-3xl border border-border bg-surface/95 backdrop-blur-sm overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Invitation */}
            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-14 flex flex-col justify-between gap-8 border-b lg:border-b-0 lg:border-r border-border">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-[12px] font-mono text-foreground/90">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400" />
                  Open to Full-Time &amp; Engineering Opportunities
                </div>

                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-accent-soft mb-3">
                    06 / Contact
                  </span>
                  <H2 className="text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08]">
                    Let&apos;s build something meaningful together.
                  </H2>
                </div>

                <Text muted className="max-w-xl">
                  I&apos;m open to software engineering, full-stack, backend, and
                  applied AI roles—as well as interesting technical collaborations.
                  Feel free to reach out directly by email or connect on GitHub
                  and LinkedIn.
                </Text>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Button asChild variant="accent" size="lg">
                  <a href={`mailto:${socials.email}`}>
                    <Mail aria-hidden="true" size={17} />
                    Send an Email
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
              </div>
            </div>

            {/* Right Direct Channels */}
            <div className="lg:col-span-5 bg-background/50 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  Direct Channels
                </span>

                {/* Email Copy Card */}
                <div className="rounded-xl border border-border bg-surface p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="block font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground mb-1">
                      Email
                    </span>
                    <a
                      href={`mailto:${socials.email}`}
                      className="block truncate text-[14.5px] font-medium text-foreground hover:text-accent-soft transition-colors"
                    >
                      {socials.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? "Email copied to clipboard" : "Copy email address"}
                    title={copied ? "Copied!" : "Copy email"}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground hover:border-border-strong transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <Check aria-hidden="true" size={15} className="text-emerald-400" />
                    ) : (
                      <Copy aria-hidden="true" size={15} />
                    )}
                  </button>
                  <span className="sr-only" role="status" aria-live="polite">
                    {copied ? "Email address copied to clipboard" : ""}
                  </span>
                </div>

                {/* GitHub */}
                <a
                  href={socials.links[0].url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile (opens in a new tab)"
                  className="group rounded-xl border border-border bg-surface p-4 flex items-center justify-between gap-3 transition-colors hover:border-border-strong hover:bg-surface-elevated"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground">
                      <FaGithub aria-hidden="true" size={17} />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[14.5px] font-medium text-foreground">
                        GitHub
                      </span>
                      <span className="block truncate font-mono text-[12px] text-muted-foreground">
                        github.com/AnkithBinagekar
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    size={16}
                    className="text-muted-foreground group-hover:text-accent-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                  />
                </a>

                {/* LinkedIn */}
                <a
                  href={socials.links[1].url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile (opens in a new tab)"
                  className="group rounded-xl border border-border bg-surface p-4 flex items-center justify-between gap-3 transition-colors hover:border-border-strong hover:bg-surface-elevated"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground">
                      <FaLinkedin aria-hidden="true" size={17} />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[14.5px] font-medium text-foreground">
                        LinkedIn
                      </span>
                      <span className="block truncate font-mono text-[12px] text-muted-foreground">
                        linkedin.com/in/ankithbinagekar
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    size={16}
                    className="text-muted-foreground group-hover:text-accent-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                  />
                </a>
              </div>

              <div className="pt-4 border-t border-border/80 flex items-center gap-2 text-[13px] font-mono text-muted-foreground">
                <MapPin aria-hidden="true" size={14} className="text-accent-soft shrink-0" />
                <span>{socials.location}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
