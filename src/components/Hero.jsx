"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="py-16 md:py-24 border-b border-[var(--border)]">

      {/* Hero content with Profile Image */}
      <div className="flex flex-col-reverse md:flex-row md:items-center justify-between gap-6 mb-8">
        <div className="flex-1">
          {/* Status line */}
          <div className="flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-green)]" />
            <span className="text-xs text-[var(--ink-muted)] mono">Available for work</span>
          </div>

          {/* Name and role */}
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight text-[var(--ink)]">
            Muhammed Murshid
          </h1>
          <h2 className="text-lg text-[var(--accent)] font-medium mt-3">
            Python & Full-Stack Developer | SaaS Architect
          </h2>
        </div>
        
        {/* Profile Image */}
        <div className="relative w-48 h-48 md:w-64 md:h-64 flex-shrink-0">
          <img
            src="/profile.png"
            alt="Muhammed Murshid"
            className="w-full h-full object-cover rounded-full border border-[var(--border)] hover:border-[var(--accent)] grayscale hover:grayscale-0 transition-all duration-500 shadow-sm"
          />
        </div>
      </div>

      {/* Bio */}
      <p className="text-sm text-[var(--ink-muted)] max-w-xl mt-6 leading-relaxed">
        I build multi-tenant SaaS platforms, real-time WebSocket systems, and automated deployment pipelines. Focused on clean architecture and reliable infrastructure.
      </p>

      {/* Actions & socials */}
      <div className="flex flex-wrap items-center gap-6 mt-8">
        <a
          href="#projects"
          className="px-5 py-2 text-xs font-medium bg-[var(--accent)] text-[var(--cream)] rounded hover:opacity-90 transition-opacity cursor-pointer"
        >
          View Projects
        </a>
        <a
          href="/Muhammed_Murshid_Python_Developer.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2 text-xs font-medium border border-[var(--border)] text-[var(--ink-light)] rounded hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors flex items-center gap-1 cursor-pointer"
        >
          Resume
        </a>
        <a
          href="#contact"
          className="px-5 py-2 text-xs font-medium border border-[var(--border)] text-[var(--ink-light)] rounded hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
        >
          Contact
        </a>
        <div className="flex items-center gap-4 ml-auto text-[var(--ink-muted)]">
          <a
            href="https://github.com/murshidmhd"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs hover:text-[var(--accent)] transition-colors flex items-center gap-1"
          >
            GitHub <ArrowUpRight className="w-3 h-3" />
          </a>
          <a
            href="https://www.linkedin.com/in/murshid70/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs hover:text-[var(--accent)] transition-colors flex items-center gap-1"
          >
            LinkedIn <ArrowUpRight className="w-3 h-3" />
          </a>
          <a
            href="https://wa.me/917012046930"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs hover:text-[var(--accent)] transition-colors flex items-center gap-1"
          >
            WhatsApp <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Minimal stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px mt-14 border border-[var(--border)] rounded overflow-hidden">
        <div className="bg-[var(--surface)] p-4">
          <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider block">Stack</span>
          <span className="text-sm font-medium mt-1 block text-[var(--ink)]">Django · React · FastAPI</span>
        </div>
        <div className="bg-[var(--surface)] p-4">
          <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider block">Focus</span>
          <span className="text-sm font-medium mt-1 block text-[var(--ink)]">Multi-tenant SaaS</span>
        </div>
        <div className="bg-[var(--surface)] p-4">
          <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider block">Infra</span>
          <span className="text-sm font-medium mt-1 block text-[var(--ink)]">Docker · AWS · CI/CD</span>
        </div>
        <div className="bg-[var(--surface)] p-4">
          <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider block">Real-time</span>
          <span className="text-sm font-medium mt-1 block text-[var(--ink)]">WebSockets · Redis</span>
        </div>
      </div>

    </section>
  );
}
