"use client";

import React from "react";
import { ArrowUpRight, Sparkles, Terminal, Server, Zap } from "lucide-react";

const highlights = [
  {
    label: "BACKEND CORE",
    value: "Django · FastAPI · Python",
    icon: Terminal,
    variant: "light",
  },
  {
    label: "CLIENT FOCUS",
    value: "Websites · SaaS MVPs",
    icon: Sparkles,
    variant: "orange",
  },
  {
    label: "INFRASTRUCTURE",
    value: "Docker · AWS · PostgreSQL",
    icon: Server,
    variant: "light",
  },
  {
    label: "REAL-TIME & ASYNC",
    value: "WebSockets · Redis · Celery",
    icon: Zap,
    variant: "dark",
  },
];

export default function Hero() {
  return (
    <section className="py-8 md:py-12 border-b border-[var(--border)]">
      {/* Full-Width Landscape Autumn Cover Hero */}
      <div className="relative w-full rounded-3xl overflow-hidden border border-[var(--border)] shadow-xl mb-8 min-h-[460px] md:min-h-[520px] flex items-center">
        {/* Background Cover Image */}
        <img
          src="/autumn-cover.jpg"
          alt="Autumn greenery forest canopy in golden-hour sunlight"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Editorial Gradient Scrim for Crisp Typography Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f0e0c]/90 via-[#0f0e0c]/65 to-[#0f0e0c]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e0c]/70 via-transparent to-transparent" />

        {/* Foreground Content */}
        <div className="relative z-10 p-8 sm:p-12 md:p-16 max-w-2xl">
          {/* Availability Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-medium text-white/90 mono">
              Available for Freelance &amp; Full-Time · 0 Days Notice
            </span>
          </div>

          {/* Name & Editorial Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] text-white">
            Muhammed Murshid
          </h1>
          <p className="text-2xl sm:text-3xl font-serif italic text-[#ff8552] mt-2 leading-snug">
            Python Full-Stack Engineer &amp; SaaS Architect
          </p>

          {/* Bio */}
          <p className="text-sm sm:text-base text-white/85 max-w-xl mt-5 leading-relaxed">
            I design and ship high-converting business websites, multi-tenant SaaS platforms, and scalable Python backends. Clean architecture, fast delivery, zero bloat.
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3.5 mt-8">
            <a
              href="#contact"
              className="px-6 py-2.5 text-xs font-semibold bg-[var(--accent)] text-white rounded-xl shadow-md hover:bg-[var(--orange-dark)] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              Start a Project <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="#projects"
              className="px-5 py-2.5 text-xs font-medium bg-white/15 backdrop-blur-md border border-white/25 text-white rounded-xl hover:bg-white/25 transition-all cursor-pointer"
            >
              View Work
            </a>
            <a
              href="/Muhammed_Murshid_Python_Developer.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 text-xs font-medium border border-white/20 text-white/80 rounded-xl hover:border-white/50 hover:text-white transition-all cursor-pointer"
            >
              Resume
            </a>
          </div>

          {/* Quick Links */}
          <div className="flex items-center gap-5 mt-7 text-white/75">
            <a
              href="https://github.com/murshidmhd"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium hover:text-[#ff8552] transition-colors flex items-center gap-1"
            >
              GitHub <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href="https://www.linkedin.com/in/murshid70/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium hover:text-[#ff8552] transition-colors flex items-center gap-1"
            >
              LinkedIn <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href="https://wa.me/917012046930"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium hover:text-[#ff8552] transition-colors flex items-center gap-1"
            >
              WhatsApp <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* 4-Card Modern Bento Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {highlights.map((item) => {
          const Icon = item.icon;
          const cardClass =
            item.variant === "orange"
              ? "bg-gradient-to-br from-[var(--orange-primary)] to-[var(--orange-secondary)] text-white border-transparent shadow-md"
              : item.variant === "dark"
              ? "bg-gradient-to-br from-[#1b1917] to-[#0f0e0c] text-white border-[#2a2724] shadow-md"
              : "bg-[var(--surface)] text-[var(--ink)] border-[var(--border)] shadow-xs hover:border-[var(--accent)]";

          const labelClass =
            item.variant === "light" ? "text-[var(--ink-muted)]" : "text-white/75";
          const iconClass =
            item.variant === "dark"
              ? "text-[var(--orange-secondary)]"
              : item.variant === "orange"
              ? "text-white"
              : "text-[var(--accent)]";

          return (
            <div
              key={item.label}
              className={`rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-0.5 ${cardClass}`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`text-[10px] font-medium tracking-wider mono uppercase ${labelClass}`}>
                  {item.label}
                </span>
                <Icon className={`w-4 h-4 ${iconClass}`} />
              </div>
              <div className="text-sm font-semibold tracking-tight">{item.value}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
