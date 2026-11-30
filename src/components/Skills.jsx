"use client";

import React, { useState } from "react";
import { coreSkills, learningSkills } from "@/data/skillsData";

export default function Skills() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredSkills = coreSkills.filter(
    (skill) => activeTab === "all" || skill.category === activeTab
  );

  return (
    <section className="py-16 border-b border-[var(--border)]" id="skills">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
        <div>
          <span className="text-[10px] font-semibold tracking-widest uppercase text-[var(--accent)] mono">
            Tech Stack
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--ink)] mt-1">
            Skills &amp; Architecture
          </h2>
          <p className="text-xs text-[var(--ink-muted)] mt-1">
            Technologies I use in production systems.
          </p>
        </div>

        <div className="flex gap-1.5 mt-4 sm:mt-0 p-1 rounded-xl bg-[var(--surface)] border border-[var(--border)]">
          {["all", "frontend", "backend", "devops"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium capitalize transition-all cursor-pointer ${
                activeTab === tab
                  ? "bg-[var(--accent)] text-white shadow-xs"
                  : "text-[var(--ink-muted)] hover:text-[var(--accent)]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Skill tags */}
      <div className="flex flex-wrap gap-2.5">
        {filteredSkills.map((skill) => (
          <span
            key={skill.name}
            className="px-4 py-2 text-xs font-medium rounded-xl border border-[var(--border)] text-[var(--ink-light)] bg-[var(--surface)] hover:border-[var(--accent)] hover:text-[var(--accent)] hover:-translate-y-0.5 transition-all duration-200 cursor-default shadow-2xs"
          >
            {skill.name}
          </span>
        ))}
      </div>

      {/* Currently exploring */}
      <div className="mt-10 pt-8 border-t border-[var(--border-light)]">
        <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider mono block mb-3">
          Currently Exploring
        </span>
        <div className="flex flex-wrap gap-2.5">
          {learningSkills.map((skill) => (
            <span
              key={skill.name}
              className="px-4 py-2 text-xs rounded-xl border border-dashed border-[var(--border)] text-[var(--ink-muted)] bg-[var(--cream)]/50 hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors cursor-default"
            >
              {skill.name}
              <span className="ml-2 text-[9px] mono opacity-60">
                {skill.status === "Learning" ? "↻" : "→"}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
