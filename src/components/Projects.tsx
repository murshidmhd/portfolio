"use client";

import React, { useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

interface MockNode {
  id: string;
  name: string;
  role: string;
  description: string;
  tech: string;
}

const mockNodes: MockNode[] = [
  { id: "std-client", name: "Student React Client", role: "Frontend", description: "Vite + React 18 single page app featuring RIASEC dynamic radar charts and horizontal coordinate-mapped roadmap visualizations.", tech: "React / Vite / Recharts" },
  { id: "nginx-router", name: "Nginx reverse proxy", role: "Edge Routing", description: "Alpine Nginx container resolving multi-tenant organization request domains dynamically and routing HTTP/Websocket channels streams.", tech: "Docker Nginx" },
  { id: "django-tenants", name: "Tenant Middleware", role: "Database Router", description: "django-tenants framework reading request host headers to dynamically switch database schemas for isolated data storage.", tech: "PostgreSQL Schema Router" },
  { id: "django-rest", name: "Django core API", role: "Backend Controller", description: "Process controllers validating JWT sessions, calculating psychometric scores, ledgering wallet accounts, and verifying payments.", tech: "Python / DRF / simpleJWT" },
  { id: "ai-microservice", name: "FastAPI Uvicorn API", role: "AI Processing", description: "High-concurrency microservice routing student profile parameters to Gemini model endpoints to prepare structured JSON milestones.", tech: "FastAPI / Uvicorn" },
  { id: "channels-wsgi", name: "Channels Websockets", role: "Real-time Messaging", description: "Daphne ASGI sockets handler routing chat streams under room S{std}_C{cns} formats and supporting WebRTC calling signaling.", tech: "Daphne / WebSockets" },
  { id: "postgres-db", name: "PostgreSQL Database", role: "Schema Database", description: "SaaS database holding global public records and private individual schemas for separate college client installations.", tech: "PostgreSQL 15" },
  { id: "redis-broker", name: "Redis Cache broker", role: "System Queue", description: "Fast, in-memory channels queue synchronizing WebSocket streams under <1ms latency and serving as event broker for Celery queues.", tech: "Redis 7 / Memory Cache" }
];

export default function Projects() {
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);
  const [focusedNode, setFocusedNode] = useState<MockNode | null>(mockNodes[0]);

  return (
    <section className="py-16 border-b border-[var(--border)]" id="projects">

      {/* Header */}
      <h2 className="text-xl font-semibold tracking-tight">Projects</h2>
      <p className="text-xs text-[var(--ink-muted)] mt-1 mb-10">Production systems I've built and deployed.</p>

      {/* PathWise card */}
      <div className="border border-[var(--border)] rounded overflow-hidden">

        {/* Card header */}
        <div className="bg-[var(--surface)] px-6 py-3 border-b border-[var(--border)] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-green-600" />
            <span className="text-sm font-medium">PathWise — Career SaaS Platform</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-[var(--ink-muted)] mono">
            <span>django-tenants</span>
            <span>·</span>
            <span>React Flow</span>
            <span>·</span>
            <span>FastAPI</span>
          </div>
        </div>

        {/* Card body */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">

          {/* Left: description */}
          <div className="p-6 lg:border-r border-[var(--border)]">
            <p className="text-sm text-[var(--ink-light)] leading-relaxed">
              A multi-tenant career guidance and mentor consulting platform built for educational institutions. Integrates dynamic psychometric assessments, Google Gemini career roadmap generators, real-time consultation chats, and cryptographic wallet transaction ledgers.
            </p>

            <div className="mt-6 space-y-2">
              {[
                "PostgreSQL multi-schema segmentation isolating tenant data",
                "Daphne WebSockets channels for real-time consultations",
                "Gemini AI generating milestone nodes for React Flow",
                "SHA-256 HMAC payment verification on transaction ledgers"
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-[var(--ink-muted)]">
                  <span className="text-[var(--ink)] mt-0.5">—</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 mt-8 pt-6 border-t border-[var(--border-light)]">
              <button
                onClick={() => setIsOverlayOpen(true)}
                className="px-4 py-2 text-xs font-medium bg-[var(--ink)] text-[var(--cream)] rounded hover:opacity-90 transition-opacity"
              >
                System Architecture
              </button>
              <a
                href="https://github.com/murshidmhd/PathWise_backend"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors flex items-center gap-1"
              >
                Source Code <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Right: service registry */}
          <div className="p-6">
            <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider block mb-4">Service Registry</span>
            <div className="border border-[var(--border)] rounded overflow-hidden mono text-xs">
              {[
                { label: "TENANT SCHEMA", value: "tenant_vimal" },
                { label: "REST API (WSGI)", value: "django:8000" },
                { label: "SOCKETS (ASGI)", value: "daphne:8000" },
                { label: "AI SERVICE", value: "uvicorn:8002" },
                { label: "CHANNEL BROKER", value: "redis:7" },
                { label: "DATABASE", value: "postgresql:15" },
              ].map((row, i) => (
                <div key={i} className={`flex justify-between px-4 py-2.5 ${i < 5 ? 'border-b border-[var(--border-light)]' : ''}`}>
                  <span className="text-[var(--ink-muted)]">{row.label}</span>
                  <span className="text-[var(--ink)]">{row.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 px-4 py-2 rounded bg-[var(--surface)] border border-[var(--border-light)] flex items-center justify-between text-[10px] mono">
              <span className="text-[var(--ink-muted)]">pipeline: beta → deploy</span>
              <span className="text-green-700 font-medium">SUCCESS</span>
            </div>
          </div>

        </div>
      </div>

      {/* Architecture overlay */}
      {isOverlayOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--ink)]/60 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl max-h-[80vh] rounded bg-[var(--cream)] border border-[var(--border)] shadow-2xl flex flex-col overflow-hidden">

            {/* Overlay header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)]">
              <div>
                <h4 className="text-base font-semibold">System Architecture</h4>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">Click any node to inspect its function.</p>
              </div>
              <button
                onClick={() => setIsOverlayOpen(false)}
                className="p-1.5 rounded hover:bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Overlay body */}
            <div className="flex-grow grid grid-cols-1 md:grid-cols-2 overflow-hidden">

              {/* Node list */}
              <div className="border-r border-[var(--border)] overflow-y-auto">
                {mockNodes.map((node) => (
                  <button
                    key={node.id}
                    onClick={() => setFocusedNode(node)}
                    className={`w-full px-6 py-3.5 text-left border-b border-[var(--border-light)] transition-colors ${
                      focusedNode?.id === node.id ? "bg-[var(--surface)]" : "hover:bg-[var(--surface)]"
                    }`}
                  >
                    <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider mono block">{node.role}</span>
                    <span className="text-sm font-medium block mt-0.5">{node.name}</span>
                  </button>
                ))}
              </div>

              {/* Node detail */}
              <div className="p-6 overflow-y-auto">
                {focusedNode ? (
                  <div>
                    <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider mono">{focusedNode.role}</span>
                    <h5 className="text-lg font-semibold mt-1">{focusedNode.name}</h5>

                    <div className="mt-6 space-y-4">
                      <div>
                        <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider block mb-1">Technology</span>
                        <span className="text-xs mono bg-[var(--surface)] px-3 py-1.5 rounded border border-[var(--border-light)] inline-block">{focusedNode.tech}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider block mb-1">Description</span>
                        <p className="text-sm text-[var(--ink-light)] leading-relaxed">{focusedNode.description}</p>
                      </div>
                    </div>

                    <div className="mt-8 pt-4 border-t border-[var(--border-light)] text-[10px] text-[var(--ink-muted)] mono">
                      node/{focusedNode.id}
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full text-xs text-[var(--ink-muted)]">
                    Select a node to inspect.
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      )}

    </section>
  );
}
