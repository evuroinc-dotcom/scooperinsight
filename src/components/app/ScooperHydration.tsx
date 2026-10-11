'use client';

import React, { useState, useEffect, useRef } from "react";

// ─── NIR_ScanPacket Simulation Engine ───────────────────────────────────────
// Reflects the firmware struct: float absorbance[18]
function simulateNIRPacket(): Promise<{ 
  scan_id: number, 
  absorbance: number[], 
  temp_c: number, 
  timestamp: number 
}> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Primary absorbance bands (log10 ratios)
      const absorbance = Array.from({ length: 18 }, (_, i) => {
        // Higher absorbance in moisture regions (index 6: 970nm, index 12: 1450nm)
        let val = 0.35 + Math.random() * 0.2;
        if (i === 6) val += 0.25 + Math.random() * 0.15;
        if (i === 12) val += 0.35 + Math.random() * 0.2;
        return parseFloat(val.toFixed(4));
      });

      resolve({ 
        scan_id: Math.floor(Math.random() * 255),
        absorbance, 
        temp_c: 22 + Math.floor(Math.random() * 4), // Ambient drift factor
        timestamp: Date.now() 
      });
    }, 1100);
  });
}

// Map NIR absorbance → hydration % using NIR_ScanPacket data
function computeHydrationFromPacket(absorbance: number[], reference: any) {
  const a970 = absorbance[6];
  const a1450 = absorbance[12];
  
  const ref970  = reference.spectralBaseline["970nm"]  || 0.52;
  const ref1450 = reference.spectralBaseline["1450nm"] || 0.77;

  // Weighted signal calculation
  const signal = (a970 * 0.35 + a1450 * 0.65);
  const refSig = (ref970 * 0.35 + ref1450 * 0.65);

  const ratio = signal / refSig;
  const hydration = Math.min(100, Math.max(0, Math.round(ratio * reference.biomarkerTargets.moisture.value)));

  return {
    hydration,
    a970,
    a1450,
    status: hydration >= 68 ? "optimal" : hydration >= 55 ? "low" : "critical",
  };
}

const DEFAULT_REFERENCE = {
  petName: "Buddy",
  breed: "Labrador",
  spectralBaseline: { "970nm": 0.52, "1450nm": 0.77 },
  biomarkerTargets: { moisture: { value: 72, range: [68, 76] } },
};

const STATUS: any = {
  optimal:  { label: "Optimal",  color: "#56d8ff", glow: "rgba(86,216,255,0.25)", bar: "#1a4fd6", icon: "●" },
  low:      { label: "Low",      color: "#FFB830", glow: "rgba(255,184,48,0.25)", bar: "#FFB830", icon: "◐" },
  critical: { label: "Critical", color: "#FF4560", glow: "rgba(255,69,96,0.25)", bar: "#FF4560", icon: "○" },
};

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

  async function triggerScan() {
    if (phase === "scanning" || phase === "connecting") return;

    setPhase("connecting");
    setResult(null);
    setDisplayVal(0);
    setWave(null);

    await new Promise(r => setTimeout(r, 600));
    setPhase("scanning");

    // Pull raw binary packet from simulated BLE stream
    const packet = await simulateNIRPacket();
    const scanResult = computeHydrationFromPacket(packet.absorbance, DEFAULT_REFERENCE);
    
    const entry = { ...scanResult, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
    
    setWave(packet.absorbance);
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
        .shimmer-text {
          background: linear-gradient(90deg, #4a5270 0%, #c0c8e8 40%, #c0c8e8 60%, #4a5270 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer-simple 1.8s linear infinite;
        }
        @keyframes shimmer-simple {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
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

        <div style={{
          position: "absolute", top: -60, left: "50%", transform: "translateX(-50%)",
          width: 200, height: 120,
          background: phase === "result" ? `radial-gradient(ellipse, ${st.glow} 0%, transparent 70%)` : "radial-gradient(ellipse, rgba(30,37,64,0.18) 0%, transparent 70%)",
          transition: "background 0.6s ease",
          pointerEvents: "none"
        }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 22 }}>
          <div>
            <div style={{ fontSize: 10, color: "#3a4260", letterSpacing: "0.18em", fontWeight: 700, marginBottom: 4 }}>
              NIR_PACKET V4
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
              ? <PulseDot color="#56d8ff" />
              : <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#1e2540", display: "inline-block" }} />
            }
            <span style={{ fontSize: 9, color: "#3a4260", letterSpacing: "0.1em" }}>
              {phase === "connecting" ? "BLE_SYNC" : phase === "scanning" ? "NIR_STREAM" : phase === "result" ? "PARSED" : "STANDBY"}
            </span>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center", position: "relative", marginBottom: 4 }}>
          <HydrationRing
            value={phase === "result" ? displayVal : 0}
            color={st.color}
            glow={st.glow}
            animating={animating}
          />
          <div style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center"
          }}>
            {phase === "idle" && (
              <div style={{ color: "#2a3045", fontSize: 11, letterSpacing: "0.1em" }}>INIT SCAN</div>
            )}
            {(phase === "connecting" || phase === "scanning") && (
              <div className="shimmer-text" style={{ fontSize: 11, letterSpacing: "0.12em", fontWeight: 700 }}>
                {phase === "connecting" ? "SYNCING..." : "INGESTING..."}
              </div>
            )}
            {phase === "result" && (
              <div>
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
              </div>
            )}
          </div>

          {phase === "scanning" && (
            <div style={{
              position: "absolute", top: 40, left: "50%", transform: "translateX(-50%)",
              width: 140, height: 2, background: "#56d8ff", opacity: 0.5, borderRadius: 1,
              animation: "scan-line 0.8s ease-in-out infinite alternate",
              boxShadow: "0 0 8px #56d8ff"
            }} />
          )}
        </div>

        {phase === "result" && result && (
          <div style={{
            background: "#0d1020", borderRadius: 12, padding: "10px 12px 6px",
            marginBottom: 14, border: "1px solid #1a1f2e",
          }}>
            <div style={{ fontSize: 9, color: "#3a4260", letterSpacing: "0.12em", marginBottom: 2 }}>
              18-BAND ABSORBANCE PACKET
            </div>
            <SpectralWave data={wave} color={st.color} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 8, color: "#2a3045", marginTop: 2 }}>
              <span>DRIFT_ADJ {result.a970.toFixed(3)}</span>
              <span>CAL_SYNC {result.a1450.toFixed(3)}</span>
            </div>
          </div>
        )}

        <button
          onClick={triggerScan}
          disabled={phase === "scanning" || phase === "connecting"}
          style={{ 
            width: "100%", 
            border: 'none', 
            background: 'none', 
            cursor: 'pointer',
            padding: 0
          }}
        >
          <div style={{
            borderRadius: 14, padding: "14px 0",
            background: phase === "scanning" || phase === "connecting"
              ? "#1a1f2e"
              : "linear-gradient(135deg, #006699 0%, #004d73 100%)",
            color: phase === "scanning" || phase === "connecting" ? "#3a4260" : "#ffffff",
            fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 14,
            letterSpacing: "0.04em", textAlign: "center",
            transition: "all 0.2s ease",
            boxShadow: phase === "result" ? "0 4px 24px rgba(0,102,153,0.18)" : "none"
          }}>
            {phase === "connecting" ? "SYNCING..." :
             phase === "scanning"   ? "RECEIVING..." :
             phase === "result"     ? "NEW_SCAN" :
                                      "INIT_LINK"}
          </div>
        </button>

        <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", fontSize: 8, color: "#2a3045" }}>
          <span>CRC_16: OK</span>
          <span>TEMP: 22.4°C</span>
        </div>
      </div>
    </>
  );
}
