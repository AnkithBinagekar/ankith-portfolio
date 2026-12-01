import Link from "next/link";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Container } from "@/components/ui/container";
import { navItems } from "@/components/layout/navigation";
import { socials } from "@/data/socials";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border bg-background">
      <Container className="py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-border/70">
          <div className="space-y-2.5">
            <Link
              href="/#home"
              className="group inline-flex items-center gap-2.5"
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-md border border-border-strong/80 bg-surface font-mono text-[11px] font-semibold text-foreground"
              >
                AB
              </span>
              <span className="font-heading text-[16px] font-bold tracking-[0.06em] text-foreground">
                ANKITH BINAGEKAR<span className="text-accent">.</span>
              </span>
            </Link>
            <p className="text-[14px] text-muted-foreground max-w-xs">
              Full-Stack Developer | Backend Engineering | AI &amp; Machine Learning
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-[13.5px] font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${socials.email}`}
              aria-label="Send an email"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:text-foreground hover:border-accent/50 transition-colors"
            >
              <Mail aria-hidden="true" size={16} />
            </a>
            <a
              href={socials.links[0].url}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub (opens in a new tab)"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:text-foreground hover:border-accent/50 transition-colors"
            >
              <FaGithub aria-hidden="true" size={16} />
            </a>
            <a
              href={socials.links[1].url}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:text-foreground hover:border-accent/50 transition-colors"
            >
              <FaLinkedin aria-hidden="true" size={16} />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] font-mono text-muted-foreground/75">
          <p>&copy; {currentYear} Ankith Binagekar. All rights reserved.</p>
          <p>NEXT.JS 16 · TYPESCRIPT · TAILWIND CSS · FRAMER MOTION</p>
        </div>
      </Container>
    </footer>
  );
}
