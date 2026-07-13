"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "PathWise",
    subtitle: "Career Guidance SaaS Platform",
    status: "live",
    description:
      "A multi-tenant career guidance platform for colleges. Students take psychometric assessments, get AI-generated career roadmaps, and book real-time video consultations with mentors — all within their institution's isolated environment.",
    highlights: [
      "Multi-tenant architecture — each college gets its own isolated data schema",
      "AI-powered career roadmaps generated from psychometric assessment results",
      "Real-time chat and video consultations between students and counselors",
      "Integrated wallet system with Razorpay payment verification",
    ],
    tech: ["React", "Django REST", "FastAPI", "PostgreSQL", "Redis", "Docker", "WebSockets", "Gemini AI"],
    links: {
      github: "https://github.com/murshidmhd/PathWise_backend",
    },
    image: "/pathwise.png",
  },
  {
    title: "the_book",
    subtitle: "Second-Hand Marketplace",
    status: "completed",
    description:
      "A peer-to-peer marketplace where users list, browse, and reserve second-hand items. Includes category-based search, image uploads, buyer-seller chat, and a booking system that prevents double-listing conflicts.",
    highlights: [
      "Category-based product listings with search and filter functionality",
      "Booking reservation system to lock items during buyer-seller negotiation",
      "Cloud-based image uploads with automatic compression",
      "Real-time messaging between buyers and sellers",
    ],
    tech: ["React", "Django REST", "PostgreSQL", "Cloudinary", "Django Channels"],
    links: {},
    image: "/thebook.png",
  },
];

export default function Projects() {
  return (
    <section className="py-16 border-b border-[var(--border)]" id="projects">
      <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)]">Projects</h2>
      <p className="text-xs text-[var(--ink-muted)] mt-1 mb-10">
        Things I&apos;ve built from scratch.
      </p>

      <div className="flex flex-col gap-8">
        {projects.map((project) => (
          <div
            key={project.title}
            className="border border-[var(--border)] rounded overflow-hidden hover:border-[var(--accent)] transition-all duration-300 group"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-[var(--border)] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span
                  className={`w-2 h-2 rounded-full ${
                    project.status === "live" ? "bg-[var(--accent-green)]" : "bg-[var(--ink-muted)]"
                  }`}
                />
                <div>
                  <h3 className="text-sm font-semibold text-[var(--ink)]">{project.title}</h3>
                  <span className="text-[11px] text-[var(--ink-muted)] font-light">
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
                    className="text-xs text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors flex items-center gap-1 font-medium"
                  >
                    GitHub <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors flex items-center gap-1 font-medium"
                  >
                    Live <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Details */}
              <div className={project.image ? "lg:col-span-7 space-y-4" : "lg:col-span-12 space-y-4"}>
                <p className="text-sm text-[var(--ink-light)] leading-relaxed">
                  {project.description}
                </p>

                {/* Key features */}
                <div className="space-y-1.5">
                  {project.highlights.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 text-xs text-[var(--ink-muted)]"
                    >
                      <span className="text-[var(--accent)] mt-0.5 flex-shrink-0 font-bold">—</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border-light)]">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-[10px] mono rounded border border-[var(--border)] text-[var(--ink-light)] bg-[var(--surface)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Image */}
              {project.image && (
                <div className="lg:col-span-5 w-full relative group overflow-hidden rounded border border-[var(--border)] bg-[var(--surface)] aspect-video">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-500"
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
