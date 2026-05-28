
'use client';

import React from 'react';
import Link from 'next/link';

export default function SciencePage() {
  return (
    <div className="science-page-wrapper">
      <style jsx global>{`
        :root {
          --cyan: #00e5ff;
          --cyan-dim: #0097a7;
          --teal: #00bcd4;
          --navy: #020d1a;
          --navy-mid: #041525;
          --navy-surface: #071e33;
          --navy-card: #0a2540;
          --accent-red: #ff4444;
          --text-primary: #e8f4f8;
          --text-secondary: #7ab8cc;
          --text-muted: #3d7a92;
          --gold: #ffd54f;
          --green-bio: #69f0ae;
          --wellness-yellow: #facc15;
          --neon-green: #39FF14;
        }

        .science-page-wrapper {
          background: var(--navy);
          color: var(--text-primary);
          font-family: 'Rajdhani', sans-serif;
          min-height: 100vh;
          overflow-x: hidden;
        }

        .sci-nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 18px 48px;
          background: rgba(2,13,26,0.85);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(0,229,255,0.08);
        }

        .brand-container { display: flex; flex-direction: column; align-items: center; text-decoration: none; }
        .nav-brand {
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          letter-spacing: 0.2em;
          color: #fff;
          line-height: 1;
        }
        
        .branding-labels { display: flex; flex-col items-center relative h-[60px] justify-start; }
        .nav-wellness-index {
          font-size: 10px; font-weight: 700; color: var(--wellness-yellow); letter-spacing: 0.15em; text-transform: uppercase;
          margin-top: 12px; z-index: 10;
        }
        .nav-attribution {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 7px;
          text-transform: uppercase;
          letter-spacing: 0.3em;
          color: var(--neon-green);
          position: absolute; top: 40px; white-space: nowrap;
        }

        .nav-links { display: flex; gap: 36px; }
        .nav-links a {
          font-size: 13px; letter-spacing: 0.15em; color: var(--text-secondary);
          text-decoration: none; text-transform: uppercase; font-weight: 500;
          transition: color 0.2s;
        }
        .nav-links a:hover { color: var(--cyan); }
        .nav-links a.active { color: var(--cyan); }

        .hero {
          min-height: 100vh;
          display: flex; flex-direction: column; justify-content: center;
          padding: 120px 48px 80px;
          position: relative;
          overflow: hidden;
        }

        .hero h1 {
          font-family: 'Rajdhani', sans-serif;
          font-size: clamp(52px, 8vw, 96px);
          font-weight: 700;
          line-height: 0.92;
          letter-spacing: -0.01em;
          max-width: 820px;
        }

        .hero h1 em { font-style: normal; color: var(--cyan); }

        section { padding: 100px 48px; position: relative; }

        .section-label {
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.4em;
          color: var(--cyan);
          text-transform: uppercase;
          margin-bottom: 16px;
        }

        h2 { font-size: clamp(36px, 5vw, 64px); font-weight: 700; line-height: 1.05; }
        h2 span { color: var(--cyan); }

        .code-block {
          background: #041525;
          border: 1px solid rgba(0,229,255,0.1);
          padding: 24px;
          border-radius: 4px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 13px;
          line-height: 1.6;
          color: #7ab8cc;
          margin: 24px 0;
          overflow-x: auto;
        }

        .code-keyword { color: #f472b6; }
        .code-type { color: #22d3ee; }
        .code-comment { color: #475569; font-style: italic; }

        .protocol-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          margin-top: 40px;
        }

        @media (max-width: 768px) {
          .sci-nav { padding: 16px 20px; }
          .nav-links { display: none; }
          section { padding: 60px 20px; }
          .protocol-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <nav className="sci-nav">
        <Link href="/" className="brand-container">
          <span className="nav-brand">SCOOPERINSIGHT · SPEC TX-004</span>
          <div className="flex flex-col items-center relative h-[60px] justify-start">
            <span className="nav-wellness-index">Daily Wellness Index</span>
            <span className="nav-attribution">Design by Maximuseneca</span>
          </div>
        </Link>
        <div className="nav-links">
          <a href="#how">Operation</a>
          <a href="#nir">Sensors</a>
          <a href="#protocol">Protocol</a>
          <a href="#ai">AI Engine</a>
          <a href="#connectivity">SDK</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-eyebrow">
          Scientific Foundation — Internal Spec TX-004
        </div>
        <h1>Your Dog's Health, <br /><em>Written in Light</em></h1>
        <div className="max-w-2xl mt-8 text-xl text-text-secondary leading-relaxed font-light italic">
          Every walk is a non-invasive biometric scan powered by near-infrared photonics, spectral AI, and real-time health intelligence.
        </div>
      </section>

      <section id="nir">
        <div className="section-label">02 // The Sensor</div>
        <h2>Precision <span>Spectroscopy</span> in Your Palm</h2>
        <div className="protocol-grid">
          <div>
            <p className="text-lg text-text-secondary font-light leading-relaxed mb-6">
              Our sensor captures minute variations in moisture content and protein density. By mapping these spectral "fingerprints," we calculate key metabolic indicators with clinical fidelity.
            </p>
            <div className="space-y-4">
              <div className="p-4 bg-navy-card border border-cyan/10 rounded">
                <h4 className="text-cyan text-xs uppercase tracking-widest font-bold mb-2">Moisture Detection</h4>
                <p className="text-sm text-text-muted">Primary absorption peaks at 970nm and 1450nm allow for precise specific gravity estimation.</p>
              </div>
              <div className="p-4 bg-navy-card border border-cyan/10 rounded">
                <h4 className="text-cyan text-xs uppercase tracking-widest font-bold mb-2">Protein Analysis</h4>
                <p className="text-sm text-text-muted">Amide I and II bands in the 1500-1700nm range correlate to amino acid concentration spikes.</p>
              </div>
            </div>
          </div>
          <div className="bg-navy-card p-8 rounded border border-cyan/10">
             <div className="h-40 w-full flex items-end gap-1">
                {[40, 20, 35, 80, 45, 30, 90, 60, 25, 40, 55, 30, 20, 15, 10, 5, 25, 10].map((h, i) => (
                  <div key={i} className="flex-1 bg-cyan/40 hover:bg-cyan transition-colors" style={{ height: `${h}%` }}></div>
                ))}
             </div>
             <div className="mt-4 flex justify-between text-[10px] font-mono text-text-muted">
               <span>850nm</span>
               <span>18 Bands captured</span>
               <span>1750nm</span>
             </div>
          </div>
        </div>
      </section>

      <section id="protocol" className="bg-navy-surface border-y border-cyan/5">
        <div className="section-label">03 // Data Protocol</div>
        <h2>Embedded <span>Serialization</span></h2>
        <p className="text-lg text-text-secondary font-light mt-4 mb-8 max-w-2xl">
          The ESP32 microcontroller performs on-device deconvolution of the spectral signal, packaging 18 bands of absorbance data into a calibrated binary packet for BLE transmission.
        </p>

        <div className="code-block">
          <span className="code-keyword">typedef struct</span> {"{"} <br />
          &nbsp;&nbsp;<span className="code-type">uint8_t</span>  scan_id;          <span className="code-comment">// rolling scan counter</span> <br />
          &nbsp;&nbsp;<span className="code-type">uint8_t</span>  num_wavelengths;  <span className="code-comment">// e.g., 8 or 18 bands</span> <br />
          &nbsp;&nbsp;<span className="code-type">uint32_t</span> timestamp;        <span className="code-comment">// ESP32 uptime ms</span> <br />
          &nbsp;&nbsp;<span className="code-type">float</span>    absorbance[18];   <span className="code-comment">// computed A = log10(Ref/Sample) per band</span> <br />
          &nbsp;&nbsp;<span className="code-type">uint8_t</span>  temp_c;           <span className="code-comment">// ambient temp for drift correction</span> <br />
          &nbsp;&nbsp;<span className="code-type">uint16_t</span> checksum; <br />
          {"}"} NIR_ScanPacket;
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
           <div className="p-6 border border-rule/20 bg-white/5 rounded">
              <span className="text-cyan font-mono text-xs">DRIFT CORRECTION</span>
              <p className="text-sm text-text-muted mt-2">The integrated thermistor (temp_c) allows the AI engine to compensate for LED thermal shift in varying walk climates.</p>
           </div>
           <div className="p-6 border border-rule/20 bg-white/5 rounded">
              <span className="text-cyan font-mono text-xs">ABSORBANCE MATH</span>
              <p className="text-sm text-text-muted mt-2">Data is transmitted as pre-computed Log10 ratios to reduce processing overhead on the mobile companion app.</p>
           </div>
           <div className="p-6 border border-rule/20 bg-white/5 rounded">
              <span className="text-cyan font-mono text-xs">INTEGRITY CHECK</span>
              <p className="text-sm text-text-muted mt-2">CRC-16 checksums ensure spectral packets are free from BLE interference artifacts before ingestion.</p>
           </div>
        </div>
      </section>

      <section id="connectivity">
        <div className="section-label">04 // Connectivity</div>
        <h2>The <span>ScooperInsight</span> Mobile SDK</h2>
        <div className="code-block">
          <span className="code-comment">// React Native — react-native-ble-plx or expo-ble</span> <br />
          <span className="code-keyword">import</span> {"{ BleManager }"} <span className="code-keyword">from</span> <span className="code-type">'react-native-ble-plx'</span>; <br /><br />
          <span className="code-keyword">const</span> manager = <span className="code-keyword">new</span> BleManager(); <br /><br />
          <span className="code-comment">// Scan for ScooperLeash devices</span> <br />
          manager.startDeviceScan( <br />
          &nbsp;&nbsp;[SCOOPERLEASH_SERVICE_UUID], <br />
          &nbsp;&nbsp;{"{ allowDuplicates: false }"}, <br />
          &nbsp;&nbsp;(error, device) =&gt; {"{"} <br />
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="code-keyword">if</span> (device.name?.includes(<span className="code-type">'ScooperLeash'</span>)) {"{"} <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;connectAndSubscribe(device); <br />
          &nbsp;&nbsp;&nbsp;&nbsp;{"}"} <br />
          &nbsp;&nbsp;{"}"} <br />
          );
        </div>
      </section>

      <footer className="p-12 border-t border-cyan/10 flex justify-between items-center text-[10px] font-mono tracking-widest text-text-muted uppercase">
        <div className="flex flex-col items-center">
          <div className="flex flex-col items-center">
            <span className="text-white text-xs mb-1">© 2025 SCOOPERINSIGHT INC · INTERNAL SPEC TX-004</span>
            <div className="flex flex-col items-center relative h-[60px] justify-start">
              <span className="text-amber-400 font-bold uppercase tracking-widest text-[10px] mt-[12px] z-10">Daily Wellness Index</span>
              <span className="text-[#39FF14] text-[8px] uppercase tracking-[0.3em] font-mono absolute top-[40px] whitespace-nowrap">Design by Maximuseneca</span>
            </div>
          </div>
        </div>
        <div className="flex gap-6">
          <Link href="/" className="hover:text-cyan transition-colors">Return home</Link>
          <a href="#" className="hover:text-cyan transition-colors">Firmware Docs</a>
        </div>
      </footer>
    </div>
  );
}
