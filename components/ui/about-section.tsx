"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section id="about" className="w-full bg-neutral-950 py-28 md:py-36">
      <div className="max-w-360 mx-auto px-6">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="font-mono text-xs tracking-[0.2em] uppercase text-neutral-500 mb-12"
        >
          01 / About
        </motion.p>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-4/5 w-full max-w-md">
              {/* Offset frame */}
              <div className="absolute inset-0 translate-x-3 translate-y-3 border border-white/20" />
              {/* Image */}
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src="/images/marcus-hartmann.jpg"
                  alt="Marcus Hartmann"
                  fill
                  className="object-cover"
                  // Square photo in a 4:5 frame: 1.25 × the frame width
                  sizes="(min-width: 2880px) 840px, (min-width: 1920px) 29.2vw, (min-width: 496px) 560px, calc(125vw - 60px)"
                />
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex max-w-xl flex-col gap-6 lg:max-w-none"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-2">
                Marcus Hartmann
              </h2>
              <p className="font-mono text-sm text-neutral-500 tracking-wide">
                Frontend Developer
              </p>
            </div>

            <div className="w-10 h-px bg-neutral-800" />

            <div className="flex flex-col gap-4 text-neutral-400 text-base leading-relaxed">
              <p>
                Pharmacist turned developer. In the pharmacy, a lot still ran on
                fax machines, printouts and binders, mostly for data-protection
                reasons. I started building small Power Apps to get rid of some
                of that paper, got hooked on writing software and trained as a
                frontend developer.
              </p>
              <p>
                <span className="text-white font-medium">What I do: </span>Today
                I work only on digital topics: websites, a migration from
                WordPress to Sanity and Next.js, AI integrations, n8n
                automations and small internal tools for everyday tasks.
              </p>
              <p>
                <span className="text-white font-medium">How I work:</span>{" "}
                I work directly with the people who use what I build. We figure
                out what they actually need, I ship a first version quickly and
                improve it from there. Claude Code is my daily pair programmer.
                Architecture and code quality are my responsibility.
              </p>
              <p>
                <span className="text-white font-medium">Background: </span>I
                know both sides. I spent years in pharmacy work, so I understand
                the processes I&apos;m building for. And pharmacy taught me to be
                careful: small mistakes there have real consequences.
              </p>
            </div>

            <div className="flex gap-4 pt-2">
              <a
                href="#contact"
                className="font-mono text-xs tracking-widest uppercase text-white
                                           border border-white px-5 py-2.5
                                           hover:bg-white hover:text-neutral-900
                                           transition-colors duration-200"
              >
                Contact
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
