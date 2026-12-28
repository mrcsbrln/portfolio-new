"use client";

import {
  useId,
  useState,
  type ComponentType,
  type SVGProps,
} from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { projects, type Project, type Tech } from "@/lib/projects";
import { ArrowUpRight } from "@/components/ui/arrow-up-right";
import {
  IconMistral,
  IconN8n,
  IconNextjs,
  IconPrisma,
  IconSQLite,
  IconStripe,
  IconSupabase,
  IconTailwind,
  IconTypeScript,
} from "@/components/ui/skill-icons";
import { cn } from "@/lib/utils";

const techIcons: Record<Tech, ComponentType<SVGProps<SVGSVGElement>>> = {
  "Next.js": IconNextjs,
  TypeScript: IconTypeScript,
  Supabase: IconSupabase,
  n8n: IconN8n,
  "Mistral AI": IconMistral,
  SQLite: IconSQLite,
  Tailwind: IconTailwind,
  Prisma: IconPrisma,
  Stripe: IconStripe,
};

function Screenshot({
  project,
  sizes,
  className,
}: {
  project: Project;
  sizes: string;
  className?: string;
}) {
  return (
    <Image
      src={project.image}
      alt={`Screenshot of ${project.name}`}
      fill
      sizes={sizes}
      className={cn(
        "object-cover object-top",
        // Takes the glare off light interfaces on the dark page
        project.lightImage && "brightness-[0.88]",
        className,
      )}
    />
  );
}

function ProjectLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex items-center gap-1.5 border-b border-white/20 pb-1 font-mono text-xs tracking-widest uppercase text-neutral-300 outline-none transition-colors duration-200 hover:border-white hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-neutral-950"
    >
      {children} <ArrowUpRight />
    </a>
  );
}

function ProjectBody({ project }: { project: Project }) {
  return (
    <>
      <p className="max-w-xl text-base leading-relaxed text-neutral-300">
        {project.description}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
        <ul aria-label="Tech stack" className="flex items-center gap-3">
          {project.tags.map((tech) => {
            const Icon = techIcons[tech];
            return (
              <li key={tech} title={tech}>
                <Icon
                  aria-hidden
                  className="h-6 w-6 brightness-0 invert opacity-70 transition-opacity duration-200 hover:opacity-100"
                />
                <span className="sr-only">{tech}</span>
              </li>
            );
          })}
        </ul>
        <div className="ml-auto flex items-center gap-5">
          <ProjectLink
            href={project.live}
            label={`${project.name}: Live (opens in new tab)`}
          >
            Live
          </ProjectLink>
          <ProjectLink
            href={project.github}
            label={`${project.name}: GitHub (opens in new tab)`}
          >
            GitHub
          </ProjectLink>
        </div>
      </div>
    </>
  );
}

// Small screens: everything open, one project below the other
function ProjectStack() {
  return (
    <ol className="space-y-16 lg:hidden">
      {projects.map((project) => (
        <li key={project.name}>
          <div className="relative mb-6 aspect-video overflow-hidden border border-neutral-800 bg-neutral-900">
            <Screenshot project={project} sizes="calc(100vw - 3rem)" />
          </div>
          <h3 className="mb-3 text-3xl font-bold tracking-tighter text-white">
            {project.name}
          </h3>
          <ProjectBody project={project} />
        </li>
      ))}
    </ol>
  );
}

// Large screens: a list of names next to one stage. Exactly one project is
// open, so the height stays the same while switching.
function ProjectShowcase() {
  const [active, setActive] = useState(0);
  const id = useId();

  return (
    <div className="hidden lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-x-16">
      <ol className="border-b border-white/10">
        {projects.map((project, i) => {
          const open = i === active;
          return (
            <li key={project.name} className="border-t border-white/10">
              <h3>
                <button
                  type="button"
                  id={`${id}-name-${i}`}
                  aria-expanded={open}
                  aria-controls={`${id}-details-${i}`}
                  onClick={() => setActive(i)}
                  className={cn(
                    "group grid w-full grid-cols-[3rem_1fr_auto] items-center py-4.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-white",
                    open ? "cursor-default" : "cursor-pointer",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-neutral-500"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "text-3xl font-bold tracking-tighter transition-colors duration-300 motion-reduce:transition-none",
                      open
                        ? "text-white"
                        : "text-neutral-500 group-hover:text-neutral-200",
                    )}
                  >
                    {project.name}
                  </span>
                  {/* Plus that loses its vertical stroke when open */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative h-3 w-3 transition-colors duration-300 motion-reduce:transition-none",
                      open
                        ? "text-neutral-500"
                        : "text-neutral-500 group-hover:text-white",
                    )}
                  >
                    <span className="absolute inset-x-0 top-1/2 h-px bg-current" />
                    <span
                      className={cn(
                        "absolute inset-y-0 left-1/2 w-px bg-current transition-transform duration-300 motion-reduce:transition-none",
                        open && "scale-y-0",
                      )}
                    />
                  </span>
                </button>
              </h3>
              <div
                id={`${id}-details-${i}`}
                role="region"
                aria-labelledby={`${id}-name-${i}`}
                inert={!open}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                  open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="overflow-hidden">
                  {/* Fits the longest description, so nothing below moves */}
                  <div className="min-h-[12rem] pb-5 pl-12 xl:min-h-[9rem]">
                    <ProjectBody project={project} />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="relative aspect-video overflow-hidden border border-neutral-800 bg-neutral-900">
        {projects.map((project, i) => (
          <div
            key={project.name}
            aria-hidden={i !== active}
            className={cn(
              "absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:transition-none",
              i === active ? "opacity-100" : "opacity-0",
            )}
          >
            <Screenshot
              project={project}
              sizes="(min-width: 1920px) 41vw, (min-width: 1440px) 49rem, 54vw"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="w-full bg-neutral-950 py-28 md:py-36">
      <div className="w-full max-w-360 mx-auto px-6">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="font-mono text-xs tracking-[0.2em] uppercase text-neutral-500 mb-10"
        >
          03 / Projects
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-12"
        >
          Selected work
        </motion.h2>

        <ProjectStack />
        <ProjectShowcase />
      </div>
    </section>
  );
}
