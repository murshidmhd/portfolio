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
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)]">Skills</h2>
          <p className="text-xs text-[var(--ink-muted)] mt-1">
            Technologies I use in production.
          </p>
        </div>

        <div className="flex gap-1 mt-4 sm:mt-0">
          {["all", "frontend", "backend", "devops"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded text-xs capitalize transition-colors cursor-pointer ${
                activeTab === tab
                  ? "bg-[var(--accent)] text-[var(--cream)]"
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
            className="px-4 py-2 text-xs rounded border border-[var(--border)] text-[var(--ink-light)] bg-[var(--surface)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-default"
          >
            {skill.name}
          </span>
        ))}
      </div>

      {/* Currently learning */}
      <div className="mt-10 pt-8 border-t border-[var(--border-light)]">
        <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider mono block mb-3">
          Currently Learning
        </span>
        <div className="flex flex-wrap gap-2.5">
          {learningSkills.map((skill) => (
            <span
              key={skill.name}
              className="px-4 py-2 text-xs rounded border border-dashed border-[var(--border)] text-[var(--ink-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors cursor-default"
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
