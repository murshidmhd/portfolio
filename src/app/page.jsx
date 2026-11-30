"use client";

import React from "react";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import PaperAirplane from "@/components/PaperAirplane";
import { FallingLeaves } from "falling-leaves/react";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-[var(--cream)] overflow-x-hidden">

      {/* Falling Autumn Leaves */}
      <FallingLeaves
        fullScreen
        count={18}
        size={[12, 22]}
        speed={[0.5, 1.1]}
        opacity={0.55}
        zIndex={20}
        shapes={["maple", "ginkgo"]}
        colors={["#E06D44", "#D97757", "#F2A65A", "#C85A32"]}
      />

      {/* Background Ambient Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="glow-blob w-[500px] h-[500px] -top-[100px] -left-[100px]" />
        <div className="glow-blob w-[400px] h-[400px] top-[35%] -right-[100px] bg-[var(--orange-secondary)] opacity-10" style={{ animationDelay: "-5s" }} />
        <div className="glow-blob w-[600px] h-[600px] bottom-[15%] -left-[150px] opacity-15" style={{ animationDelay: "-10s" }} />
      </div>

      {/* Floating Paper Airplane */}
      <PaperAirplane />

      {/* Top bar */}
      <header className="sticky top-0 z-50 w-full bg-[var(--cream)]/80 backdrop-blur-md border-b border-[var(--border)] transition-all duration-300">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-sm font-semibold tracking-tight">
            murshid<span className="text-[var(--accent)] font-bold">.dev</span>
          </span>
          <nav className="flex gap-8 text-xs font-medium">
            <a
              href="#skills"
              className="relative py-1 text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[var(--accent)] hover:after:w-full after:transition-all after:duration-300"
            >
              Skills
            </a>
            <a
              href="#projects"
              className="relative py-1 text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[var(--accent)] hover:after:w-full after:transition-all after:duration-300"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="relative py-1 text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[var(--accent)] hover:after:w-full after:transition-all after:duration-300"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Dashboard grid */}
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-0">
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </div>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
          <span>© {new Date().getFullYear()} Muhammed Murshid</span>
          <span className="italic text-[var(--ink-light)]">Be kind, not too kind.</span>
          <span className="mono text-[10px]">React · Django · FastAPI · Docker</span>
        </div>
      </footer>

    </main>
  );
}
