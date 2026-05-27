"use client";

import React, { useState, useRef, useEffect } from "react";

interface ConsoleLine {
  text: string;
  type: "system" | "success" | "warn" | "error" | "input" | "info";
  timestamp: string;
}

export default function Interactive() {
  const [history, setHistory] = useState<ConsoleLine[]>([
    { text: "PathWise CLI v1.0.0 initialized.", type: "system", timestamp: "10:30:00" },
    { text: "Type 'help' or click a command below.", type: "info", timestamp: "10:30:01" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const consoleEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const getTimeString = () => {
    const now = new Date();
    return now.toTimeString().split(" ")[0];
  };

  const addLine = (text: string, type: ConsoleLine["type"] = "info") => {
    setHistory((prev) => [...prev, { text, type, timestamp: getTimeString() }]);
  };

  const runCommand = (cmd: string) => {
    const cleanCmd = cmd.trim().toLowerCase();
    if (!cleanCmd) return;

    setHistory((prev) => [...prev, { text: `$ ${cmd}`, type: "input", timestamp: getTimeString() }]);

    setTimeout(() => {
      switch (cleanCmd) {
        case "help":
          addLine("Available commands:", "system");
          addLine("  status        — Check database and server health", "info");
          addLine("  architecture  — Print system topology", "info");
          addLine("  deploy        — Simulate CI/CD pipeline", "info");
          addLine("  clear         — Clear terminal", "info");
          break;

        case "status":
          addLine("Auditing PathWise cluster...", "system");
          setTimeout(() => addLine("  DATABASE    PostgreSQL 15: connected", "success"), 200);
          setTimeout(() => addLine("  SOCKETS     Daphne ASGI: operational", "success"), 400);
          setTimeout(() => addLine("  CACHE       Redis 7: active (<1ms)", "success"), 600);
          setTimeout(() => addLine("  AI          Gemini API: verified", "success"), 800);
          setTimeout(() => addLine("  PAYMENTS    Razorpay: ready", "success"), 1000);
          break;

        case "architecture":
          addLine("System topology:", "system");
          addLine("  React Client ── HTTPS ──▶ Nginx:80", "info");
          addLine("                              │", "info");
          addLine("                       Tenant Router", "info");
          addLine("                        ┌─────┴─────┐", "info");
          addLine("                  Django:8000   FastAPI:8002", "info");
          addLine("                        │            │", "info");
          addLine("                  PostgreSQL    Gemini AI", "info");
          break;

        case "deploy":
          addLine("Starting deploy pipeline...", "warn");
          setTimeout(() => addLine("1. Webhook trigger on branch beta", "info"), 400);
          setTimeout(() => addLine("2. Logging into ghcr.io registry", "info"), 900);
          setTimeout(() => addLine("3. Building Docker images", "info"), 1400);
          setTimeout(() => addLine("4. Pushed to container registry", "success"), 2200);
          setTimeout(() => addLine("5. SSH handshake with EC2", "info"), 2800);
          setTimeout(() => addLine("6. docker-compose up -d --pull", "info"), 3500);
          setTimeout(() => addLine("7. Deploy complete. Status: online", "success"), 4200);
          break;

        case "clear":
          setHistory([]);
          break;

        default:
          addLine(`Unknown command: '${cmd}'. Type 'help'.`, "error");
          break;
      }
    }, 100);

    setInputValue("");
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") runCommand(inputValue);
  };

  const getLineColor = (type: ConsoleLine["type"]) => {
    switch (type) {
      case "system": return "font-medium";
      case "success": return "text-green-800";
      case "warn": return "text-amber-800";
      case "error": return "text-red-800";
      case "input": return "font-medium";
      default: return "text-[var(--ink-light)]";
    }
  };

  return (
    <section className="py-16 border-b border-[var(--border)]" id="terminal">

      <h2 className="text-xl font-semibold tracking-tight">Terminal</h2>
      <p className="text-xs text-[var(--ink-muted)] mt-1 mb-8">Interactive simulation of the PathWise infrastructure.</p>

      {/* Command presets */}
      <div className="flex flex-wrap gap-2 mb-4">
        {["help", "status", "architecture", "deploy", "clear"].map((cmd) => (
          <button
            key={cmd}
            onClick={() => runCommand(cmd)}
            className="px-3 py-1.5 text-xs mono border border-[var(--border)] rounded hover:bg-[var(--surface)] transition-colors"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal window */}
      <div className="border border-[var(--border)] rounded overflow-hidden">

        {/* Terminal bar */}
        <div className="flex items-center justify-between px-4 py-2 bg-[var(--surface)] border-b border-[var(--border)] text-xs text-[var(--ink-muted)]">
          <span className="mono">terminal — pathwise</span>
          <div className="flex gap-1.5">
            <span className="w-2 h-2 rounded-full border border-[var(--border)]" />
            <span className="w-2 h-2 rounded-full border border-[var(--border)]" />
            <span className="w-2 h-2 rounded-full border border-[var(--border)]" />
          </div>
        </div>

        {/* Output */}
        <div className="p-4 overflow-y-auto max-h-[280px] flex flex-col gap-1.5 mono text-xs">
          {history.map((line, idx) => (
            <div key={idx} className="flex gap-3 items-start">
              <span className="text-[10px] text-[var(--ink-muted)] flex-shrink-0 w-16">{line.timestamp}</span>
              <span className={getLineColor(line.type)}>{line.text}</span>
            </div>
          ))}
          <div ref={consoleEndRef} />
        </div>

        {/* Input */}
        <div className="flex items-center gap-2 px-4 py-3 bg-[var(--surface)] border-t border-[var(--border)] mono text-xs">
          <span className="text-[var(--ink-muted)]">$</span>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="type a command..."
            className="flex-grow bg-transparent border-none outline-none text-[var(--ink)] placeholder-[var(--ink-muted)]"
          />
        </div>

      </div>
    </section>
  );
}
