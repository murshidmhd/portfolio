"use client";

import React from "react";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Interactive from "@/components/Interactive";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen w-full">

      {/* Top bar */}
      <header className="w-full border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-sm font-semibold tracking-tight">
            murshid<span className="text-[var(--ink-muted)]">.dev</span>
          </span>
          <nav className="flex gap-8 text-xs text-[var(--ink-muted)]">
            <a href="#skills" className="hover:text-[var(--ink)] transition-colors">Skills</a>
            <a href="#projects" className="hover:text-[var(--ink)] transition-colors">Projects</a>
            <a href="#terminal" className="hover:text-[var(--ink)] transition-colors">Terminal</a>
            <a href="#contact" className="hover:text-[var(--ink)] transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      {/* Dashboard grid */}
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-0">
        <Hero />
        <Skills />
        <Projects />
        <Interactive />
        <Contact />
      </div>

      {/* Footer */}
      <footer className="border-t border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between text-xs text-[var(--ink-muted)]">
          <span>© {new Date().getFullYear()} Muhammed Murshid</span>
          <span className="mono text-[10px]">Next.js · TypeScript · Django</span>
        </div>
      </footer>

    </main>
  );
}
