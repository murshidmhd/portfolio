"use client";

import React from "react";
import { ArrowUpRight, Sparkles, Terminal, Layers, Server, Zap } from "lucide-react";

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
    <section className="py-12 md:py-20 border-b border-[var(--border)]">
      {/* Main Hero Grid */}
      <div className="flex flex-col-reverse md:flex-row md:items-center justify-between gap-10 mb-12">
        <div className="flex-1 max-w-2xl">
          {/* Availability Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)] shadow-xs mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] font-medium text-[var(--ink-light)] mono">
              Available for Freelance & Full-Time · 0 Days Notice
            </span>
          </div>

          {/* Name & Editorial Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] text-[var(--ink)]">
            Muhammed Murshid
          </h1>
          <p className="text-2xl sm:text-3xl font-serif italic text-[var(--accent)] mt-2 leading-snug">
            Python Full-Stack Engineer &amp; SaaS Architect
          </p>

          {/* Bio */}
          <p className="text-sm sm:text-base text-[var(--ink-light)] max-w-xl mt-5 leading-relaxed">
            I design and ship high-converting business websites, multi-tenant SaaS platforms, and scalable Python backends. Clean architecture, fast delivery, zero bloat.
          </p>

          {/* Primary Actions & Socials */}
          <div className="flex flex-wrap items-center gap-3.5 mt-8">
            <a
              href="#contact"
              className="px-6 py-2.5 text-xs font-semibold bg-[var(--accent)] text-white rounded-xl shadow-sm hover:bg-[var(--orange-dark)] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              Start a Project <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="#projects"
              className="px-5 py-2.5 text-xs font-medium bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)] rounded-xl hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all cursor-pointer"
            >
              View Work
            </a>
            <a
              href="/Muhammed_Murshid_Python_Developer.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 text-xs font-medium border border-[var(--border)] text-[var(--ink-muted)] rounded-xl hover:border-[var(--accent)] hover:text-[var(--ink)] transition-all cursor-pointer"
            >
              Resume
            </a>
          </div>

          {/* Quick Links */}
          <div className="flex items-center gap-5 mt-7 text-[var(--ink-muted)]">
            <a
              href="https://github.com/murshidmhd"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium hover:text-[var(--accent)] transition-colors flex items-center gap-1"
            >
              GitHub <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href="https://www.linkedin.com/in/murshid70/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium hover:text-[var(--accent)] transition-colors flex items-center gap-1"
            >
              LinkedIn <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href="https://wa.me/917012046930"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium hover:text-[var(--accent)] transition-colors flex items-center gap-1"
            >
              WhatsApp <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Profile Image with Elevated Capsule Frame */}
        <div className="relative w-52 h-68 md:w-64 md:h-84 flex-shrink-0 group self-center md:self-auto">
          <div className="absolute inset-0 bg-gradient-to-tr from-[var(--orange-primary)] to-[var(--orange-secondary)] rounded-[120px] translate-x-3 translate-y-3 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:translate-y-1.5 opacity-90" />
          <div className="absolute inset-0 border-2 border-[var(--surface)] bg-[var(--surface)] rounded-[120px] overflow-hidden shadow-lg">
            <img
              src="/profile.png"
              alt="Muhammed Murshid"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
          {/* Floating Location Badge */}
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-3.5 py-1 rounded-full bg-[var(--ink)] text-[var(--cream)] text-[10px] font-medium mono shadow-md flex items-center gap-1.5">
            <Layers className="w-3 h-3 text-[var(--orange-secondary)]" />
            Kerala · Remote Worldwide
          </div>
        </div>
      </div>

      {/* 4-Card Modern Bento Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-4">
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
