"use client";

import React, { useState } from "react";
import { skillsData, SkillItem } from "@/data/skillsData";

export default function Skills() {
  const [activeTab, setActiveTab] = useState<'all' | 'frontend' | 'backend' | 'devops'>('all');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const filteredSkills = skillsData.filter(
    (skill) => activeTab === 'all' || skill.category === activeTab
  );

  return (
    <section className="py-16 border-b border-[var(--border)]" id="skills">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Skills</h2>
          <p className="text-xs text-[var(--ink-muted)] mt-1">Technologies I work with in production systems.</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mt-4 md:mt-0">
          {(['all', 'frontend', 'backend', 'devops'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); setSelectedSkill(null); }}
              className={`px-3 py-1.5 rounded text-xs capitalize transition-colors ${
                activeTab === tab
                  ? "bg-[var(--ink)] text-[var(--cream)]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* Skill list */}
        <div className="lg:col-span-7">
          <div className="border border-[var(--border)] rounded overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-12 gap-4 px-4 py-2 bg-[var(--surface)] text-[10px] text-[var(--ink-muted)] uppercase tracking-wider border-b border-[var(--border)]">
              <span className="col-span-5">Technology</span>
              <span className="col-span-4">Category</span>
              <span className="col-span-3 text-right">Level</span>
            </div>
            {/* Rows */}
            {filteredSkills.map((skill) => (
              <button
                key={skill.name}
                onClick={() => setSelectedSkill(skill)}
                className={`w-full grid grid-cols-12 gap-4 px-4 py-3 text-left border-b border-[var(--border-light)] last:border-b-0 transition-colors ${
                  selectedSkill?.name === skill.name
                    ? "bg-[var(--surface)]"
                    : "hover:bg-[var(--surface)]"
                }`}
              >
                <span className="col-span-5 text-sm font-medium truncate">{skill.name}</span>
                <span className="col-span-4 text-xs text-[var(--ink-muted)] capitalize mono">{skill.category}</span>
                <span className="col-span-3 text-xs text-right mono">{skill.level}%</span>
              </button>
            ))}
          </div>
        </div>

        {/* Detail panel */}
        <div className="lg:col-span-5">
          {selectedSkill ? (
            <div className="border border-[var(--border)] rounded p-5">
              <div className="flex items-start justify-between border-b border-[var(--border-light)] pb-4 mb-4">
                <div>
                  <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider mono block">{selectedSkill.category}</span>
                  <h3 className="text-base font-semibold mt-1">{selectedSkill.name}</h3>
                </div>
                <span className="text-sm font-medium mono">{selectedSkill.level}%</span>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider block mb-1">Description</span>
                  <p className="text-sm text-[var(--ink-light)] leading-relaxed">{selectedSkill.description}</p>
                </div>
                <div>
                  <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider block mb-1">Production Usage</span>
                  <p className="text-xs text-[var(--ink-muted)] leading-relaxed bg-[var(--surface)] p-3 rounded border border-[var(--border-light)]">
                    {selectedSkill.application}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="border border-dashed border-[var(--border)] rounded p-8 text-center text-xs text-[var(--ink-muted)]">
              Select a skill to view details.
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
