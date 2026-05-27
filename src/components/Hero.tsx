"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="py-16 md:py-24 border-b border-[var(--border)]">

      {/* Status line */}
      <div className="flex items-center gap-2 mb-8">
        <span className="w-1.5 h-1.5 rounded-full bg-green-600" />
        <span className="text-xs text-[var(--ink-muted)] mono">Available for work</span>
      </div>

      {/* Name and role */}
      <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
        Muhammed Murshid
      </h1>
      <p className="text-lg text-[var(--ink-light)] mt-3">
        Full-Stack Developer & SaaS Architect
      </p>

      {/* Bio */}
      <p className="text-sm text-[var(--ink-muted)] max-w-xl mt-6 leading-relaxed">
        I build multi-tenant SaaS platforms, real-time WebSocket systems, and automated deployment pipelines. Focused on clean architecture and reliable infrastructure.
      </p>

      {/* Actions & socials */}
      <div className="flex flex-wrap items-center gap-6 mt-8">
        <a
          href="#projects"
          className="px-5 py-2 text-xs font-medium bg-[var(--ink)] text-[var(--cream)] rounded hover:opacity-90 transition-opacity"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="px-5 py-2 text-xs font-medium border border-[var(--border)] rounded hover:border-[var(--ink)] transition-colors"
        >
          Contact
        </a>
        <div className="flex items-center gap-4 ml-auto text-[var(--ink-muted)]">
          <a
            href="https://github.com/murshidmhd"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs hover:text-[var(--ink)] transition-colors flex items-center gap-1"
          >
            GitHub <ArrowUpRight className="w-3 h-3" />
          </a>
          <a
            href="https://linkedin.com/in/murshid-muhammed-580478298"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs hover:text-[var(--ink)] transition-colors flex items-center gap-1"
          >
            LinkedIn <ArrowUpRight className="w-3 h-3" />
          </a>
          <a
            href="https://wa.me/917012046930"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs hover:text-[var(--ink)] transition-colors flex items-center gap-1"
          >
            WhatsApp <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Minimal stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px mt-14 border border-[var(--border)] rounded overflow-hidden">
        <div className="bg-[var(--surface)] p-4">
          <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider block">Stack</span>
          <span className="text-sm font-medium mt-1 block">Django · React · FastAPI</span>
        </div>
        <div className="bg-[var(--surface)] p-4">
          <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider block">Focus</span>
          <span className="text-sm font-medium mt-1 block">Multi-tenant SaaS</span>
        </div>
        <div className="bg-[var(--surface)] p-4">
          <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider block">Infra</span>
          <span className="text-sm font-medium mt-1 block">Docker · AWS · CI/CD</span>
        </div>
        <div className="bg-[var(--surface)] p-4">
          <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider block">Real-time</span>
          <span className="text-sm font-medium mt-1 block">WebSockets · Redis</span>
        </div>
      </div>

    </section>
  );
}
