"use client";

import React from "react";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import SaaSVisualizer from "@/components/SaaSVisualizer";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-[var(--cream)]">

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
              href="#architecture"
              className="relative py-1 text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[var(--accent)] hover:after:w-full after:transition-all after:duration-300"
            >
              Architecture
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
        <SaaSVisualizer />
        <Projects />
        <Contact />
      </div>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between text-xs text-[var(--ink-muted)]">
          <span>© {new Date().getFullYear()} Muhammed Murshid</span>
          <span className="mono text-[10px]">React · Django · FastAPI · Docker</span>
        </div>
      </footer>

    </main>
  );
}
