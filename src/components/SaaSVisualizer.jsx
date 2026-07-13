"use client";

import React, { useState, useEffect, useRef } from "react";
import { Server, Database, Zap, ArrowRight, Play, RotateCcw, ShieldCheck, HelpCircle, Activity } from "lucide-react";

export default function SaaSVisualizer() {
  const [simulationType, setSimulationType] = useState("http"); // "http" or "ws"
  const [currentStep, setCurrentStep] = useState(null);
  const [logs, setLogs] = useState([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const logEndRef = useRef(null);

  const stepsInfo = {
    http: [
      {
        id: "client",
        name: "Client Browser",
        desc: "Resolves dynamic domain",
        tech: "customer-a.pathwise.dev",
        icon: Activity,
        log: "🚀 [CLIENT] Initiated HTTP GET request to https://customer-a.pathwise.dev/api/profile/",
      },
      {
        id: "nginx",
        name: "Nginx Gateway",
        desc: "Reverse Proxy & SSL",
        tech: "Port 80 / 443",
        icon: Server,
        log: "🌐 [NGINX] Routing incoming HTTP traffic. Offloading SSL/TLS. Proxying upstream to WSGI application port 8000.",
      },
      {
        id: "middleware",
        name: "Tenant Middleware",
        desc: "Extracts tenant schema",
        tech: "django-tenants",
        icon: ShieldCheck,
        log: "🛡️ [MIDDLEWARE] Intercepting request. Parsing Host header ('customer-a.pathwise.dev') -> tenant maps to schema 'customer_a'.",
      },
      {
        id: "app",
        name: "Django REST",
        desc: "WSGI Application Server",
        tech: "Python & DRF",
        icon: Server,
        log: "🐍 [DJANGO] Verifying JWT authentication. Overriding default schema and setting connection context to 'customer_a'.",
      },
      {
        id: "db",
        name: "PostgreSQL DB",
        desc: "Isolated Schema Tenancy",
        tech: "Schema: customer_a",
        icon: Database,
        log: "💾 [DATABASE] Executing query context: SET search_path TO customer_a; SELECT * FROM users_profile WHERE user_id = 42;",
      },
      {
        id: "client-response",
        name: "Client Browser",
        desc: "Renders profiles securely",
        tech: "JSON Response (200 OK)",
        icon: Activity,
        log: "✨ [CLIENT] HTTP/1.1 200 OK response successfully received in 18ms. Data isolated from other tenant schemas.",
      },
    ],
    ws: [
      {
        id: "client",
        name: "WebSocket Client",
        desc: "Handshake request",
        tech: "wss://customer-a.pathwise.dev",
        icon: Zap,
        log: "🔌 [CLIENT] Attempting WebSocket upgrade connection with wss://customer-a.pathwise.dev/ws/alerts/",
      },
      {
        id: "nginx",
        name: "Nginx Gateway",
        desc: "Connection Upgrade",
        tech: "Connection: Upgrade",
        icon: Server,
        log: "🌐 [NGINX] Handshake headers parsed. Upgrading protocol. Proxying persistent connection to ASGI upstream port 8001.",
      },
      {
        id: "middleware",
        name: "ASGI Auth Middleware",
        desc: "Resolves connection scope",
        tech: "Custom ASGI Stack",
        icon: ShieldCheck,
        log: "🛡️ [MIDDLEWARE] Authenticating connection. Reading subdomain query parameter to bind client to 'customer_a' scope.",
      },
      {
        id: "app",
        name: "FastAPI / Uvicorn",
        desc: "ASGI Async Server",
        tech: "Python & WebSockets",
        icon: Server,
        log: "⚡ [FASTAPI] WebSocket connection accepted. Creating event loop and linking socket channel to active router.",
      },
      {
        id: "db",
        name: "Redis Pub/Sub",
        desc: "Real-time State Router",
        tech: "Redis Channels",
        icon: Database,
        log: "🔴 [REDIS] Subscribing connection socket to global channel group: 'customer_a_alerts'. Ready to broadcast.",
      },
      {
        id: "client-response",
        name: "WebSocket Client",
        desc: "Persistent stateful stream",
        tech: "Established (101 Protocol)",
        icon: Zap,
        log: "🟢 [CLIENT] Stateful duplex communication channel established. Listening for active events with 0ms polling overhead.",
      },
    ],
  };

  const activeSteps = stepsInfo[simulationType];

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  // Run simulation sequence
  useEffect(() => {
    let timer;
    if (isSimulating && currentStep !== null) {
      if (currentStep < activeSteps.length) {
        // Add log
        setLogs((prev) => [...prev, activeSteps[currentStep].log]);
        
        timer = setTimeout(() => {
          setCurrentStep((prev) => prev + 1);
        }, 1100);
      } else {
        setIsSimulating(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isSimulating, currentStep, simulationType]);

  const startSimulation = () => {
    setLogs([]);
    setCurrentStep(0);
    setIsSimulating(true);
  };

  const resetSimulation = () => {
    setLogs([]);
    setCurrentStep(null);
    setIsSimulating(false);
  };

  const handleTypeChange = (type) => {
    setSimulationType(type);
    resetSimulation();
  };

  // Helper to determine if a node is currently active
  const isNodeActive = (nodeId) => {
    if (currentStep === null) return false;
    
    // The last step goes back to client (index 5)
    if (nodeId === "client" && (currentStep === 0 || currentStep === 5)) {
      return true;
    }
    
    const index = activeSteps.findIndex((s) => s.id === nodeId);
    return index === currentStep;
  };

  // Helper to determine if a node was already visited
  const isNodeVisited = (nodeId) => {
    if (currentStep === null) return false;
    
    // special handling for client
    if (nodeId === "client" && currentStep > 0) return true;
    
    const index = activeSteps.findIndex((s) => s.id === nodeId);
    return index !== -1 && index < currentStep;
  };

  // Color code system log highlights dynamically
  const highlightLog = (text) => {
    const emojiMatch = text.match(/^([^a-zA-Z0-9[\]]*)(.*)/);
    const emoji = emojiMatch ? emojiMatch[1] : "";
    const remainingText = emojiMatch ? emojiMatch[2] : text;

    const tagMatch = remainingText.match(/^(\[[A-Z-]+\])(.*)/);
    if (!tagMatch) return <span>{text}</span>;

    const [, tag, rest] = tagMatch;
    let colorClass = "text-[var(--accent)]";
    if (tag === "[CLIENT]") colorClass = "text-cyan-400";
    if (tag === "[NGINX]") colorClass = "text-[var(--accent-yellow)]";
    if (tag === "[MIDDLEWARE]") colorClass = "text-orange-400";
    if (tag === "[DJANGO]" || tag === "[FASTAPI]") colorClass = "text-[var(--accent-green)]";
    if (tag === "[DATABASE]" || tag === "[REDIS]") colorClass = "text-rose-400";

    return (
      <span className="font-mono text-xs">
        <span className="mr-1.5">{emoji}</span>
        <span className={`${colorClass} font-bold mr-1.5`}>{tag}</span>
        <span className="text-[var(--cream)]/90">{rest}</span>
      </span>
    );
  };

  return (
    <section className="py-16 border-b border-[var(--border)]" id="architecture">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)]">SaaS Architecture Sandbox</h2>
          <p className="text-xs text-[var(--ink-muted)] mt-1">
            Visualizing dynamic request routing, isolation middleware, and real-time backend state machines.
          </p>
        </div>

        {/* Switchers */}
        <div className="flex gap-1.5 mt-4 md:mt-0">
          <button
            onClick={() => handleTypeChange("http")}
            className={`px-3 py-1.5 rounded text-xs transition-colors cursor-pointer ${
              simulationType === "http"
                ? "bg-[var(--accent)] text-[var(--cream)]"
                : "text-[var(--ink-muted)] hover:text-[var(--accent)] border border-transparent hover:border-[var(--border)]"
            }`}
          >
            HTTP Request (Django REST)
          </button>
          <button
            onClick={() => handleTypeChange("ws")}
            className={`px-3 py-1.5 rounded text-xs transition-colors cursor-pointer ${
              simulationType === "ws"
                ? "bg-[var(--accent)] text-[var(--cream)]"
                : "text-[var(--ink-muted)] hover:text-[var(--accent)] border border-transparent hover:border-[var(--border)]"
            }`}
          >
            WebSocket Handshake (FastAPI)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Sandbox Canvas */}
        <div className="lg:col-span-7 border border-[var(--border)] rounded p-6 bg-[var(--surface)] flex flex-col justify-between relative overflow-hidden min-h-[420px]">
          {/* Subtle grid pattern background */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--ink)_1px,_transparent_1px)] bg-[size:16px_16px]" />
          
          <div className="relative z-10 space-y-6 my-auto">
            {/* Top row: Entry Gateways */}
            <div className="grid grid-cols-3 gap-4">
              {/* Node: Client */}
              <div
                className={`p-3 border rounded text-center transition-all duration-300 ${
                  isNodeActive("client")
                    ? "border-[var(--accent)] shadow-md scale-102 bg-[var(--accent-light)]/20"
                    : isNodeVisited("client")
                    ? "border-[var(--ink)] opacity-85"
                    : "border-[var(--border)] opacity-60"
                }`}
              >
                <div className="flex justify-center mb-1.5">
                  <Activity className={`w-5 h-5 ${isNodeActive("client") ? "text-[var(--accent)] animate-pulse" : "text-[var(--ink-light)]"}`} />
                </div>
                <span className="text-xs font-semibold block text-[var(--ink)]">Client App</span>
                <span className="text-[10px] text-[var(--ink-muted)] block mono truncate mt-0.5 font-light">
                  {simulationType === "http" ? "GET /api/profile" : "wss://ws/alerts"}
                </span>
              </div>

              {/* Arrow */}
              <div className="flex items-center justify-center text-[var(--border)]">
                <ArrowRight className={`w-4 h-4 ${currentStep === 0 && isSimulating ? "text-[var(--accent)] animate-bounce" : "text-[var(--border)]"}`} />
              </div>

              {/* Node: Nginx */}
              <div
                className={`p-3 border rounded text-center transition-all duration-300 ${
                  isNodeActive("nginx")
                    ? "border-[var(--accent)] shadow-md scale-102 bg-[var(--accent-light)]/20"
                    : isNodeVisited("nginx")
                    ? "border-[var(--ink)] opacity-85"
                    : "border-[var(--border)] opacity-60"
                }`}
              >
                <div className="flex justify-center mb-1.5">
                  <Server className={`w-5 h-5 ${isNodeActive("nginx") ? "text-[var(--accent)]" : "text-[var(--ink-light)]"}`} />
                </div>
                <span className="text-xs font-semibold block text-[var(--ink)]">Nginx Gateway</span>
                <span className="text-[10px] text-[var(--ink-muted)] block mono mt-0.5 font-light">Reverse Proxy</span>
              </div>
            </div>

            {/* Middle row: Routing Middleware */}
            <div className="flex justify-center relative">
              {/* Vertical link helper representation */}
              <div className="h-6 w-px bg-[var(--border)] absolute -top-6 left-1/2 -translate-x-1/2" />
              
              {/* Node: Tenant Middleware */}
              <div
                className={`p-3 border rounded text-center w-2/3 transition-all duration-300 relative z-10 ${
                  isNodeActive("middleware")
                    ? "border-[var(--accent)] shadow-md scale-102 bg-[var(--accent-light)]/20"
                    : isNodeVisited("middleware")
                    ? "border-[var(--ink)] opacity-85"
                    : "border-[var(--border)] opacity-60"
                }`}
              >
                <div className="flex justify-center mb-1.5">
                  <ShieldCheck className={`w-5 h-5 ${isNodeActive("middleware") ? "text-[var(--accent)]" : "text-[var(--ink-light)]"}`} />
                </div>
                <span className="text-xs font-semibold block text-[var(--ink)]">Subdomain Tenant Middleware</span>
                <span className="text-[10px] text-[var(--ink-muted)] block mono mt-0.5 font-light">Resolves: customer_a schema</span>
              </div>
            </div>

            {/* Bottom Section: HTTP (Django) vs WebSockets (FastAPI) split paths */}
            <div className="border-t border-dashed border-[var(--border)] pt-6 relative">
              <div className="h-6 w-px bg-[var(--border)] absolute -top-0.5 left-1/2 -translate-x-1/2" />
              
              <div className="grid grid-cols-2 gap-8">
                {/* Branch Left: Django REST Framework */}
                <div
                  className={`p-4 border rounded transition-all duration-300 flex flex-col justify-between ${
                    simulationType === "http"
                      ? isNodeActive("app") || isNodeActive("db")
                        ? "border-[var(--accent)] bg-[var(--accent-light)]/10"
                        : "border-[var(--border)] opacity-80"
                      : "border-[var(--border-light)] opacity-25 pointer-events-none"
                  }`}
                >
                  <div className="mb-4">
                    <span className="text-[9px] uppercase tracking-widest mono text-[var(--ink-muted)] block mb-1">HTTP Pipeline</span>
                    <div className={`p-3 border rounded text-center transition-all bg-[var(--surface)] ${
                      isNodeActive("app") ? "border-[var(--accent)] shadow bg-[var(--accent-light)]/20" : "border-[var(--border)]"
                    }`}>
                      <Server className="w-4 h-4 mx-auto mb-1 text-[var(--ink-light)]" />
                      <span className="text-xs font-semibold block text-[var(--ink)]">Django REST</span>
                      <span className="text-[9px] text-[var(--ink-muted)] mono font-light">WSGI Application</span>
                    </div>
                  </div>

                  <div className="flex justify-center text-[var(--border)] my-1.5">
                    <span className="text-xs font-serif font-bold">↓</span>
                  </div>

                  <div className={`p-3 border rounded text-center transition-all bg-[var(--surface)] ${
                    isNodeActive("db") ? "border-[var(--accent)] shadow bg-[var(--accent-light)]/20" : "border-[var(--border)]"
                  }`}>
                    <Database className="w-4 h-4 mx-auto mb-1 text-[var(--ink-light)]" />
                    <span className="text-xs font-semibold block text-[var(--ink)]">PostgreSQL</span>
                    <span className="text-[9px] text-[var(--ink-muted)] mono font-light">schema: customer_a</span>
                  </div>
                </div>

                {/* Branch Right: FastAPI WebSockets */}
                <div
                  className={`p-4 border rounded transition-all duration-300 flex flex-col justify-between ${
                    simulationType === "ws"
                      ? isNodeActive("app") || isNodeActive("db")
                        ? "border-[var(--accent)] bg-[var(--accent-light)]/10"
                        : "border-[var(--border)] opacity-80"
                      : "border-[var(--border-light)] opacity-25 pointer-events-none"
                  }`}
                >
                  <div className="mb-4">
                    <span className="text-[9px] uppercase tracking-widest mono text-[var(--ink-muted)] block mb-1">Stateful Stream</span>
                    <div className={`p-3 border rounded text-center transition-all bg-[var(--surface)] ${
                      isNodeActive("app") ? "border-[var(--accent)] shadow bg-[var(--accent-light)]/20" : "border-[var(--border)]"
                    }`}>
                      <Zap className="w-4 h-4 mx-auto mb-1 text-[var(--accent)]" />
                      <span className="text-xs font-semibold block text-[var(--ink)]">FastAPI</span>
                      <span className="text-[9px] text-[var(--ink-muted)] mono font-light">ASGI WebSockets</span>
                    </div>
                  </div>

                  <div className="flex justify-center text-[var(--border)] my-1.5">
                    <span className="text-xs font-serif font-bold">↓</span>
                  </div>

                  <div className={`p-3 border rounded text-center transition-all bg-[var(--surface)] ${
                    isNodeActive("db") ? "border-[var(--accent)] shadow bg-[var(--accent-light)]/20" : "border-[var(--border)]"
                  }`}>
                    <Database className="w-4 h-4 mx-auto mb-1 text-[var(--ink-light)]" />
                    <span className="text-xs font-semibold block text-[var(--ink)]">Redis DB</span>
                    <span className="text-[9px] text-[var(--ink-muted)] mono font-light font-light">Pub/Sub Router</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Indicator footer */}
          <div className="text-[10px] text-[var(--ink-muted)] mono flex items-center justify-between border-t border-[var(--border-light)] pt-4 mt-4">
            <span>Simulation State: {isSimulating ? "RUNNING..." : currentStep === 5 ? "COMPLETED" : "IDLE"}</span>
            <span>Multi-tenant Isolation System</span>
          </div>
        </div>

        {/* Simulator Controls & Log Output */}
        <div className="lg:col-span-5 flex flex-col justify-between border border-[var(--border)] rounded overflow-hidden">
          {/* Header Controls */}
          <div className="p-4 bg-[var(--surface)] border-b border-[var(--border)] flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider mono text-[var(--ink-light)]">Simulator Logs</span>
            <div className="flex gap-2">
              <button
                onClick={startSimulation}
                disabled={isSimulating}
                className="px-2.5 py-1 text-[10px] mono border border-[var(--border)] rounded hover:bg-[var(--accent-light)]/40 hover:text-[var(--accent)] hover:border-[var(--accent)] disabled:opacity-50 transition-colors flex items-center gap-1 font-medium cursor-pointer"
              >
                <Play className="w-3 h-3 text-[var(--accent)]" /> Simulate
              </button>
              <button
                onClick={resetSimulation}
                className="px-2.5 py-1 text-[10px] mono border border-[var(--border)] rounded hover:bg-[var(--accent-light)]/40 hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors flex items-center gap-1 font-medium cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>
          </div>

          {/* Real-time Scrolling Logs */}
          <div className="p-4 bg-[var(--ink)] text-[var(--cream)] font-mono text-[11px] overflow-y-auto h-[290px] flex-grow flex flex-col gap-2">
            {logs.length === 0 ? (
              <div className="text-[var(--ink-muted)] my-auto text-center flex flex-col items-center justify-center gap-2">
                <HelpCircle className="w-8 h-8 opacity-40 text-[var(--accent)]" />
                <span>Click &quot;Simulate&quot; above to watch how details route through the multi-tenant system.</span>
              </div>
            ) : (
              logs.map((log, idx) => (
                <div key={idx} className="leading-relaxed border-l-2 border-[var(--border-light)]/20 pl-2 py-0.5 animate-fadeIn">
                  {highlightLog(log)}
                </div>
              ))
            )}
            <div ref={logEndRef} />
          </div>

          {/* Architecture Summary Info */}
          <div className="p-4 bg-[var(--surface)] border-t border-[var(--border)] text-xs text-[var(--ink-light)] leading-relaxed">
            <h4 className="font-semibold text-xs text-[var(--ink)] mb-1">Key Concept:</h4>
            {simulationType === "http" ? (
              <p>
                <strong>Shared Database, Separate Schemas:</strong> A custom router checks the incoming host header at runtime. Django overrides the query path context dynamically, ensuring Postgres queries only touch the tenant's isolated data tables.
              </p>
            ) : (
              <p>
                <strong>Asynchronous Broadcasting:</strong> Persistent client channels bypass the heavier WSGI processes. FastAPI maps connection instances onto Redis channels, serving thousands of simultaneous sub-millisecond updates asynchronously.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
