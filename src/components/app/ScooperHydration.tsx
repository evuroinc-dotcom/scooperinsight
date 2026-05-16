'use client';

import React, { useState, useEffect, useRef } from "react";

// ─── Simulated BLE + NIR scan engine ────────────────────────────────────────
function simulateBLEScan(): Promise<{ a970: number, a1450: number, timestamp: number }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // NIR absorbance at moisture-sensitive bands: 970nm and 1450nm
      const a970  = 0.38 + Math.random() * 0.28;  // 0.38–0.66
      const a1450 = 0.61 + Math.random() * 0.32;  // 0.61–0.93
      resolve({ a970, a1450, timestamp: Date.now() });
    }, 1100);
  });
}

// Map NIR absorbance → hydration % using reference curve anchors
function computeHydration(a970: number, a1450: number, reference: any) {
  const ref970  = reference.spectralBaseline["970nm"]  || 0.52;
  const ref1450 = reference.spectralBaseline["1450nm"] || 0.77;

  // Combined band signal (weighted: 1450nm carries more moisture signal)
  const signal = (a970 * 0.35 + a1450 * 0.65);
  const refSig = (ref970 * 0.35 + ref1450 * 0.65);

  // Normalize to reference → hydration %
  const ratio = signal / refSig;
  const hydration = Math.min(100, Math.max(0, Math.round(ratio * reference.biomarkerTargets.moisture.value)));

  return {
    hydration,
    a970,
    a1450,
    status: hydration >= 68 ? "optimal" : hydration >= 55 ? "low" : "critical",
  };
}

// Healthy reference baseline
const DEFAULT_REFERENCE = {
  petName: "Buddy",
  breed: "Labrador",
  spectralBaseline: { "970nm": 0.52, "1450nm": 0.77 },
  biomarkerTargets: { moisture: { value: 72, range: [68, 76] } },
};

// ─── STATUS CONFIG ───────────────────────────────────────────────────────────
const STATUS: any = {
  optimal:  { label: "Optimal",  color: "#00E5A0", glow: "rgba(0,229,160,0.25)", bar: "#00E5A0", icon: "●" },
  low:      { label: "Low",      color: "#FFB830", glow: "rgba(255,184,48,0.25)", bar: "#FFB830", icon: "◐" },
  critical: { label: "Critical", color: "#FF4560", glow: "rgba(255,69,96,0.25)", bar: "#FF4560", icon: "○" },
};

// ─── LIVE WAVEFORM COMPONENT ──────────────────────────────────────────────────
function SpectralWave({ data, color }: { data: number[] | null, color: string }) {
  if (!data) return null;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * 200},${60 - v * 55}`).join(" ");
  return (
    <svg viewBox="0 0 200 65" style={{ width: "100%", height: 56, overflow: "visible" }}>
      <defs>
        <linearGradient id="wg_spectral" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points={`0,65 ${pts} 200,65`} fill="url(#wg_spectral)" />
    </svg>
  );
}

// ─── RING METER ───────────────────────────────────────────────────────────────
function HydrationRing({ value, color, glow, animating }: { value: number, color: string, glow: string, animating: boolean }) {
  const radius = 88;
  const circ = 2 * Math.PI * radius;
  const progress = (value / 100) * circ;
  const dashOffset = circ - progress;

  return (
    <svg width="220" height="220" viewBox="0 0 220 220" style={{ filter: `drop-shadow(0 0 18px ${glow})` }}>
      <circle cx="110" cy="110" r={radius} fill="none" stroke="#1a1f2e" strokeWidth="14" />
      <circle
        cx="110" cy="110" r={radius}
        fill="none"
        stroke={color}
        strokeWidth="14"
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={dashOffset}
        transform="rotate(-90 110 110)"
        style={{ transition: animating ? "stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1)" : "none" }}
      />
      {/* tick marks */}
      {[0, 25, 50, 75].map((pct) => {
        const angle = (pct / 100) * 360 - 90;
        const rad = (angle * Math.PI) / 180;
        const x1 = 110 + (radius - 18) * Math.cos(rad);
        const y1 = 110 + (radius - 18) * Math.sin(rad);
        const x2 = 110 + (radius + 2) * Math.cos(rad);
        const y2 = 110 + (radius + 2) * Math.sin(rad);
        return <line key={pct} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2a3045" strokeWidth="2" />;
      })}
    </svg>
  );
}

// ─── PULSE DOT (scanning indicator) ──────────────────────────────────────────
function PulseDot({ color }: { color: string }) {
  return (
    <span style={{ position: "relative", display: "inline-block", width: 10, height: 10 }}>
      <span style={{
        position: "absolute", inset: 0, borderRadius: "50%", background: color,
        animation: "pulse-ring 1.2s ease-out infinite", opacity: 0.4
      }} />
      <span style={{ position: "absolute", inset: 2, borderRadius: "50%", background: color }} />
    </span>
  );
}

// ─── HISTORY SPARKLINE ────────────────────────────────────────────────────────
function HistoryBar({ history }: { history: any[] }) {
  if (history.length < 2) return null;
  const max = 100, min = 0;
  const w = 220, h = 36;
  const pts = history.map((s, i) => {
    const x = (i / (history.length - 1)) * w;
    const y = h - ((s.hydration - min) / (max - min)) * h;
    return `${x},${y}`;
  }).join(" ");

  const lastStatus = history[history.length - 1]?.status || "optimal";
  const color = STATUS[lastStatus].color;

  return (
    <div style={{ marginTop: 8 }}>
      <div style={{ fontSize: 10, color: "#4a5270", letterSpacing: "0.12em", marginBottom: 4, fontFamily: "'Space Mono', monospace" }}>
        SESSION HISTORY — {history.length} SCANS
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height: h }}>
        <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
        {history.map((s, i) => {
          const x = (i / (history.length - 1)) * w;
          const y = h - ((s.hydration - min) / (max - min)) * h;
          return <circle key={i} cx={x} cy={y} r="2.5" fill={STATUS[s.status].color} />;
        })}
      </svg>
    </div>
  );
}

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
export default function ScooperHydration() {
  const [phase, setPhase]           = useState<"idle" | "connecting" | "scanning" | "result">("idle");
  const [result, setResult]         = useState<any>(null);
  const [displayVal, setDisplayVal] = useState(0);
  const [wave, setWave]             = useState<number[] | null>(null);
  const [history, setHistory]       = useState<any[]>([]);
  const [animating, setAnimating]   = useState(false);
  const [petData, setPetData]       = useState({ name: "Buddy", breed: "Labrador" });
  const animFrame                   = useRef<number | null>(null);

  useEffect(() => {
    const storedPet = localStorage.getItem('si_pet');
    if (storedPet) {
      const p = JSON.parse(storedPet);
      setPetData({ name: p.name, breed: p.breed });
    }
  }, []);

  // Animate the ring counter up
  function animateTo(target: number) {
    setAnimating(true);
    let start: number | null = null;
    const from = 0;
    const duration = 1100;
    const step = (ts: number) => {
      if (!start) start = ts;
      const prog = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - prog, 3);
      setDisplayVal(Math.round(from + (target - from) * ease));
      if (prog < 1) animFrame.current = requestAnimationFrame(step);
      else setAnimating(false);
    };
    animFrame.current = requestAnimationFrame(step);
  }

  // Generate fake spectral wave for visual
  function buildWave(a970: number, a1450: number) {
    const bands = 32;
    return Array.from({ length: bands }, (_, i) => {
      const t = i / (bands - 1);
      let base = 0.3 + t * 0.2;
      if (i > 10 && i < 14) base += a970 * 0.6;    // 970nm region
      if (i > 22 && i < 27) base += a1450 * 0.8;   // 1450nm region
      return Math.min(1, base + (Math.random() - 0.5) * 0.04);
    });
  }

  async function triggerScan() {
    if (phase === "scanning" || phase === "connecting") return;

    setPhase("connecting");
    setResult(null);
    setDisplayVal(0);
    setWave(null);

    await new Promise(r => setTimeout(r, 600));
    setPhase("scanning");

    const raw = await simulateBLEScan();
    const scanResult = computeHydration(raw.a970, raw.a1450, DEFAULT_REFERENCE);
    const waveData = buildWave(raw.a970, raw.a1450);

    const entry = { ...scanResult, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
    
    setWave(waveData);
    setResult(scanResult);
    setHistory(prev => [...prev, entry]);
    setPhase("result");
    animateTo(scanResult.hydration);
  }

  const st = result ? STATUS[result.status] : STATUS.optimal;

  return (
    <>
      <style>{`
        @keyframes pulse-ring {
          0%   { transform: scale(1); opacity: 0.5; }
          100% { transform: scale(2.4); opacity: 0; }
        }
        @keyframes scan-line {
          0%   { transform: translateY(0); opacity: 0.7; }
          100% { transform: translateY(56px); opacity: 0; }
        }
        @keyframes fade-up-simple {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer-simple {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .shimmer-text {
          background: linear-gradient(90deg, #4a5270 0%, #c0c8e8 40%, #c0c8e8 60%, #4a5270 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer-simple 1.8s linear infinite;
        }
        .scan-btn-custom {
          cursor: pointer;
          border: none;
          outline: none;
          background: transparent;
          padding: 0;
          transition: transform 0.15s;
        }
        .scan-btn-custom:active { transform: scale(0.95); }
        .scan-btn-custom:disabled { opacity: 0.5; cursor: not-allowed; }
      `}</style>

      <div style={{
        width: "100%",
        maxWidth: 340,
        background: "linear-gradient(160deg, #111522 0%, #0d1020 100%)",
        borderRadius: 28,
        border: "1px solid #1e2540",
        padding: "28px 24px 24px",
        fontFamily: "'Space Mono', monospace",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 32px 80px #00000080"
      }}>

        {/* Ambient top glow */}
        <div style={{
          position: "absolute", top: -60, left: "50%", transform: "translateX(-50%)",
          width: 200, height: 120,
          background: phase === "result" ? `radial-gradient(ellipse, ${st.glow} 0%, transparent 70%)` : "radial-gradient(ellipse, rgba(30,37,64,0.18) 0%, transparent 70%)",
          transition: "background 0.6s ease",
          pointerEvents: "none"
        }} />

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 22 }}>
          <div>
            <div style={{ fontSize: 10, color: "#3a4260", letterSpacing: "0.18em", fontWeight: 700, marginBottom: 4 }}>
              SCOOPERINSIGHT
            </div>
            <div style={{ fontSize: 18, fontFamily: "'Syne', sans-serif", fontWeight: 800, color: "#e0e6ff", letterSpacing: "-0.01em" }}>
              {petData.name}
              <span style={{ fontSize: 12, fontWeight: 700, color: "#3a4260", marginLeft: 8, fontFamily: "'Space Mono', monospace" }}>
                {petData.breed}
              </span>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {phase === "scanning" || phase === "connecting"
              ? <PulseDot color="#00E5A0" />
              : <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#1e2540", display: "inline-block" }} />
            }
            <span style={{ fontSize: 9, color: "#3a4260", letterSpacing: "0.1em" }}>
              {phase === "connecting" ? "CONNECTING" : phase === "scanning" ? "BLE ACTIVE" : phase === "result" ? "PAIRED" : "STANDBY"}
            </span>
          </div>
        </div>

        {/* Main ring */}
        <div style={{ display: "flex", justifyContent: "center", position: "relative", marginBottom: 4 }}>
          <HydrationRing
            value={phase === "result" ? displayVal : 0}
            color={st.color}
            glow={st.glow}
            animating={animating}
          />
          {/* Center content */}
          <div style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center"
          }}>
            {phase === "idle" && (
              <div style={{ color: "#2a3045", fontSize: 11, letterSpacing: "0.1em" }}>TAP SCOOP</div>
            )}
            {(phase === "connecting" || phase === "scanning") && (
              <div className="shimmer-text" style={{ fontSize: 11, letterSpacing: "0.12em", fontWeight: 700 }}>
                {phase === "connecting" ? "LINKING..." : "READING NIR..."}
              </div>
            )}
            {phase === "result" && (
              <div style={{ animation: "fade-up-simple 0.5s ease" }}>
                <div style={{
                  fontSize: 52, fontFamily: "'Syne', sans-serif", fontWeight: 800,
                  color: st.color, lineHeight: 1,
                  textShadow: `0 0 24px ${st.glow}`
                }}>
                  {displayVal}
                </div>
                <div style={{ fontSize: 11, color: "#4a5270", letterSpacing: "0.14em", marginTop: 2 }}>
                  % HYDRATION
                </div>
                <div style={{ marginTop: 6, fontSize: 11, color: st.color, letterSpacing: "0.1em", fontWeight: 700 }}>
                  {st.icon} {st.label.toUpperCase()}
                </div>
              </div>
            )}
          </div>

          {/* Scan overlay animation */}
          {phase === "scanning" && (
            <div style={{
              position: "absolute", top: 40, left: "50%", transform: "translateX(-50%)",
              width: 140, height: 2, background: "#00E5A0", opacity: 0.5, borderRadius: 1,
              animation: "scan-line 0.8s ease-in-out infinite alternate",
              boxShadow: "0 0 8px #00E5A0"
            }} />
          )}
        </div>

        {/* Reference range bar */}
        {phase === "result" && result && (
          <div style={{ marginBottom: 16, animation: "fade-up-simple 0.5s ease 0.3s both" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: "#3a4260", letterSpacing: "0.1em", marginBottom: 5 }}>
              <span>0%</span>
              <span style={{ color: "rgba(0,229,160,0.25)" }}>HEALTHY 68–76%</span>
              <span>100%</span>
            </div>
            <div style={{ height: 5, background: "#1a1f2e", borderRadius: 3, position: "relative" }}>
              {/* Healthy range highlight */}
              <div style={{
                position: "absolute", left: "68%", width: "8%", top: 0, bottom: 0,
                background: "rgba(0,229,160,0.1)", borderRadius: 3,
                border: "1px solid rgba(0,229,160,0.2)"
              }} />
              {/* Current position marker */}
              <div style={{
                position: "absolute",
                left: `${result.hydration}%`,
                transform: "translateX(-50%)",
                top: -3, width: 3, height: 11, borderRadius: 2,
                background: st.color,
                boxShadow: `0 0 8px ${st.color}`,
                transition: "left 1.1s cubic-bezier(.4,0,.2,1)"
              }} />
            </div>
          </div>
        )}

        {/* NIR spectral wave */}
        {wave && phase === "result" && result && (
          <div style={{
            background: "#0d1020", borderRadius: 12, padding: "10px 12px 6px",
            marginBottom: 14, border: "1px solid #1a1f2e",
            animation: "fade-up-simple 0.5s ease 0.5s both"
          }}>
            <div style={{ fontSize: 9, color: "#3a4260", letterSpacing: "0.12em", marginBottom: 2 }}>
              NIR SPECTRUM — 850–1950nm
            </div>
            <SpectralWave data={wave} color={st.color} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 8, color: "#2a3045", marginTop: 2 }}>
              <span>970nm ▲ {result.a970.toFixed(3)}</span>
              <span>1450nm ▲ {result.a1450.toFixed(3)}</span>
            </div>
          </div>
        )}

        {/* Band readings */}
        {phase === "result" && result && (
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            gap: 8, marginBottom: 14,
            animation: "fade-up-simple 0.5s ease 0.6s both"
          }}>
            {[
              { label: "970nm", val: result.a970.toFixed(3),  ref: "0.520", band: "Moisture I" },
              { label: "1450nm", val: result.a1450.toFixed(3), ref: "0.770", band: "Moisture II" },
            ].map(({ label, val, ref, band }) => (
              <div key={label} style={{
                background: "#0d1020", borderRadius: 10,
                padding: "9px 12px", border: "1px solid #1a1f2e"
              }}>
                <div style={{ fontSize: 8, color: "#3a4260", letterSpacing: "0.1em" }}>{band}</div>
                <div style={{ fontSize: 13, color: "#c0c8e8", fontWeight: 700, margin: "3px 0 1px" }}>{val}</div>
                <div style={{ fontSize: 8, color: "#2a3045" }}>REF {ref}</div>
              </div>
            ))}
          </div>
        )}

        {/* History sparkline */}
        {history.length > 1 && (
          <div style={{ marginBottom: 16, animation: "fade-up-simple 0.5s ease 0.7s both" }}>
            <HistoryBar history={history} />
          </div>
        )}

        {/* Scan trigger button */}
        <button
          className="scan-btn-custom"
          onClick={triggerScan}
          disabled={phase === "scanning" || phase === "connecting"}
          style={{ width: "100%" }}
        >
          <div style={{
            borderRadius: 14, padding: "14px 0",
            background: phase === "scanning" || phase === "connecting"
              ? "#1a1f2e"
              : "linear-gradient(135deg, #00E5A0 0%, #00b87a 100%)",
            color: phase === "scanning" || phase === "connecting" ? "#3a4260" : "#0b0e1a",
            fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 14,
            letterSpacing: "0.04em", textAlign: "center",
            transition: "all 0.2s ease",
            boxShadow: phase === "result" ? "0 4px 24px rgba(0,229,160,0.18)" : "none"
          }}>
            {phase === "connecting" ? "CONNECTING TO DEVICE..." :
             phase === "scanning"   ? "READING SAMPLE..." :
             phase === "result"     ? "⟳  SCAN AGAIN" :
                                      "SCOOP & SCAN"}
          </div>
        </button>

        {/* Footer */}
        <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", fontSize: 8, color: "#2a3045" }}>
          <span>ESP32 · NIR BLE</span>
          <span>ScooperLeash v1.0</span>
        </div>
      </div>
    </>
  );
}
