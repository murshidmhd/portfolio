"use client";

import React from "react";
import { ArrowUpRight, Globe, Cpu, Layout } from "lucide-react";

const services = [
  {
    num: "01",
    title: "Business Websites & Landing Pages",
    desc: "Fast, mobile-first Next.js & React sites engineered to convert visitors into paying leads.",
    icon: Layout,
  },
  {
    num: "02",
    title: "Full-Stack SaaS & MVPs",
    desc: "Production-grade Django / FastAPI backends, PostgreSQL schemas, auth, and Razorpay/Stripe billing.",
    icon: Globe,
  },
  {
    num: "03",
    title: "AI & RAG Automation",
    desc: "Custom document chatbots, vector search (pgvector), and async Celery + Redis pipelines.",
    icon: Cpu,
  },
];

const projects = [
  {
    title: "PathWise",
    subtitle: "Multi-Tenant AI Career Guidance SaaS",
    status: "live",
    description:
      "A multi-tenant career guidance platform for colleges. Students take psychometric assessments, receive AI-generated career roadmaps, and book real-time video consultations with mentors inside isolated tenant schemas.",
    highlights: [
      "Multi-tenant architecture — isolated data schema per institution",
      "AI-powered career roadmaps generated from psychometric assessments",
      "Real-time WebSocket chat and video consultations",
      "Integrated wallet system with Razorpay payment verification",
    ],
    tech: ["React", "Django REST", "FastAPI", "PostgreSQL", "Redis", "Docker", "WebSockets", "Gemini AI"],
    links: {
      github: "https://github.com/murshidmhd/PathWise_backend",
    },
    image: "/pathwise.png",
  },
  {
    title: "DocuPulse",
    subtitle: "Enterprise RAG & Document Intelligence",
    status: "building",
    description:
      "High-throughput document intelligence API and streaming frontend built for instant semantic retrieval across large PDF knowledge bases using vector embeddings and background worker queues.",
    highlights: [
      "Asynchronous PDF ingestion and chunking pipeline via Celery + Redis",
      "Hybrid semantic vector search powered by PostgreSQL pgvector",
      "Streaming FastAPI endpoints with low-latency citation tracking",
      "Containerized deployment with Docker and automated Pytest suite",
    ],
    tech: ["FastAPI", "PostgreSQL", "pgvector", "Celery", "Redis", "React", "Docker", "Pytest"],
    links: {
      github: "https://github.com/murshidmhd/",
    },
    image: null,
  },
  {
    title: "the_book",
    subtitle: "Peer-to-Peer Second-Hand Marketplace",
    status: "completed",
    description:
      "A peer-to-peer marketplace where users list, browse, and reserve second-hand books and items. Features category filtering, cloud image uploads, buyer-seller chat, and reservation locking.",
    highlights: [
      "Category-based product listings with fast search and filtering",
      "Booking reservation locking to prevent double-listing conflicts",
      "Cloud-based image uploads with automatic compression",
      "Real-time messaging between buyers and sellers via Channels",
    ],
    tech: ["React", "Django REST", "PostgreSQL", "Cloudinary", "Django Channels"],
    links: {},
    image: "/thebook.png",
  },
];

export default function Projects() {
  return (
    <section className="py-16 border-b border-[var(--border)]" id="projects">
      {/* Services Strip for Freelance Clients */}
      <div className="mb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6">
          <div>
            <span className="text-[10px] font-semibold tracking-widest uppercase text-[var(--accent)] mono">
              Services
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-[var(--ink)] mt-1">
              What I Build for Clients
            </h2>
          </div>
          <a
            href="#contact"
            className="text-xs font-medium text-[var(--accent)] hover:underline underline-offset-4 mt-2 sm:mt-0 flex items-center gap-1"
          >
            Request a quote <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.num}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 hover:border-[var(--accent)] hover:-translate-y-0.5 transition-all duration-300 shadow-xs"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold mono text-[var(--accent)]">
                    {srv.num}
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-[var(--orange-light)] flex items-center justify-center text-[var(--accent)]">
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-sm font-bold text-[var(--ink)] mb-2">{srv.title}</h3>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">{srv.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Engineering Work */}
      <div className="mb-8">
        <span className="text-[10px] font-semibold tracking-widest uppercase text-[var(--accent)] mono">
          Portfolio
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-[var(--ink)] mt-1">
          Featured Projects
        </h2>
        <p className="text-xs text-[var(--ink-muted)] mt-1">
          Systems and products engineered from scratch.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {projects.map((project) => (
          <div
            key={project.title}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden hover:border-[var(--accent)] transition-all duration-300 shadow-xs group"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-[var(--border-light)] flex items-center justify-between bg-[var(--cream)]/40">
              <div className="flex items-center gap-3">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    project.status === "live"
                      ? "bg-emerald-500"
                      : project.status === "building"
                      ? "bg-[var(--orange-primary)] animate-pulse"
                      : "bg-[var(--ink-muted)]"
                  }`}
                />
                <div>
                  <h3 className="text-sm font-bold text-[var(--ink)]">{project.title}</h3>
                  <span className="text-[11px] text-[var(--ink-muted)]">
                    {project.subtitle}
                  </span>
                </div>
              </div>

              {/* Links */}
              <div className="flex items-center gap-3">
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-xs text-[var(--ink-light)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors flex items-center gap-1 font-medium"
                  >
                    GitHub <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 rounded-lg bg-[var(--accent)] text-white text-xs hover:bg-[var(--orange-dark)] transition-colors flex items-center gap-1 font-medium"
                  >
                    Live <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className={project.image ? "lg:col-span-7 space-y-4" : "lg:col-span-12 space-y-4"}>
                <p className="text-sm text-[var(--ink-light)] leading-relaxed">
                  {project.description}
                </p>

                <div className="space-y-1.5">
                  {project.highlights.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2.5 text-xs text-[var(--ink-muted)]"
                    >
                      <span className="text-[var(--accent)] mt-0.5 flex-shrink-0 font-bold">→</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border-light)]">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-[10px] mono rounded-lg border border-[var(--border)] text-[var(--ink-light)] bg-[var(--cream)]/60 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {project.image && (
                <div className="lg:col-span-5 w-full relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--cream)] aspect-video shadow-xs">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
