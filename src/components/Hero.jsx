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
        
        {/* Profile Image with Capsule (Stadium) Frame & Offset Glow */}
        <div className="relative w-48 h-64 md:w-64 md:h-84 flex-shrink-0 group">
          {/* Offset sunset gradient backdrop */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[var(--orange-primary)] to-[var(--orange-secondary)] rounded-[100px] translate-x-3 translate-y-3 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:translate-y-1.5" />
          
          {/* Main Image Container */}
          <div className="absolute inset-0 border border-[var(--border)] bg-[var(--surface)] rounded-[100px] overflow-hidden shadow-sm">
            <img
              src="/profile.png"
              alt="Muhammed Murshid"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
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

      {/* Minimal stats row styled as a presentation slide dashboard */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px mt-14 border border-[var(--border)] rounded overflow-hidden shadow-sm">
        {/* Block 1: Stack (Light) */}
        <div className="bg-[var(--surface)] p-6 transition-all duration-300 hover:bg-[var(--cream-dark)]/30 group">
          <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider block font-semibold">Stack</span>
          <span className="text-sm font-bold mt-2 block text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
            Django · React · FastAPI
          </span>
        </div>
        
        {/* Block 2: Focus (Vibrant Orange Gradient) */}
        <div className="card-sunset p-6 transition-all duration-300 hover:brightness-105 flex flex-col justify-between">
          <div>
            <span className="text-[10px] text-[var(--cream)]/80 uppercase tracking-wider block font-semibold">Focus</span>
            <span className="text-sm font-bold mt-2 block text-white">
              Multi-tenant SaaS
            </span>
          </div>
        </div>

        {/* Block 3: Infra (Light) */}
        <div className="bg-[var(--surface)] p-6 transition-all duration-300 hover:bg-[var(--cream-dark)]/30 group">
          <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider block font-semibold">Infra</span>
          <span className="text-sm font-bold mt-2 block text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
            Docker · AWS · CI/CD
          </span>
        </div>

        {/* Block 4: Real-time (Dark Charcoal Gradient) */}
        <div className="card-dark p-6 transition-all duration-300 hover:brightness-110 flex flex-col justify-between relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute -right-4 -bottom-4 w-12 h-12 rounded-full bg-[var(--orange-primary)] opacity-40 blur-lg" />
          <div className="relative z-10">
            <span className="text-[10px] text-[var(--cream)]/60 uppercase tracking-wider block font-semibold">Real-time</span>
            <span className="text-sm font-bold mt-2 block text-[var(--orange-secondary)]">
              WebSockets · Redis
            </span>
          </div>
        </div>
      </div>

    </section>
  );
}
