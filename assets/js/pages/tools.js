/* ==========================================================================
   Page script: tools.html — Analog IC Design Lab
   7 Interactive Workbench Modules:
   1. MOSFET & gm/ID Sizing + ID-VDS SVG Plot
   2. Bode & Stability Analyzer + Dual SVG Plot
   3. Two-Stage Miller OTA & Current Mirror / Cascode
   4. Thermal, MOSFET & kT/C Noise Budget
   5. Pelgrom Mismatch & Metal Wire R/C/IR/EM
   6. SPICE Netlist & Testbench Generator (.cir copy/download)
   7. Analog Converters & Project Sign-off Checklist (localStorage)
   ========================================================================== */

(function () {
  const K_B = 1.380649e-23; // Boltzmann constant (J/K)
  const CHECKLIST_KEY = 'analog_ic_lab_signoff_v1';

  const PROCESS_PRESETS = {
    '180': {
      nmos: { kn: 200, vth: 0.50, l: 0.50, lambda: 0.10, vdd: 1.8 },
      pmos: { kn: 70, vth: 0.52, l: 0.50, lambda: 0.12, vdd: 1.8 }
    },
    '130': {
      nmos: { kn: 270, vth: 0.45, l: 0.35, lambda: 0.14, vdd: 1.8 },
      pmos: { kn: 95, vth: 0.48, l: 0.35, lambda: 0.16, vdd: 1.8 }
    },
    '65': {
      nmos: { kn: 450, vth: 0.35, l: 0.18, lambda: 0.25, vdd: 1.2 },
      pmos: { kn: 160, vth: 0.36, l: 0.18, lambda: 0.28, vdd: 1.2 }
    }
  };

  const SIGNOFF_GROUPS = [
    {
      title: '1. Spec & Architecture',
      items: [
        { id: 's1', text: 'Chốt thông số: VDD, I_max, Gain, GBW, SR, Swing, Noise, PSRR/CMRR.' },
        { id: 's2', text: 'Chọn topology phù hợp headroom (Telescopic / Folded / 2-Stage Miller).' },
        { id: 's3', text: 'Lập hand-calculation sheet & ngân sách dòng từng nhánh.' }
      ]
    },
    {
      title: '2. Schematic & Pre-Sim',
      items: [
        { id: 's4', text: 'Kiểm tra .OP: tất cả transistor ở đúng vùng Saturation (V_DS > V_DSAT).' },
        { id: 's5', text: 'Mô phỏng .AC: Gain, GBW, PM ≥ 60°, GM ≥ 10 dB.' },
        { id: 's6', text: 'Mô phỏng .TRAN: Slew Rate, Settling Time, overshoot & swing.' },
        { id: 's7', text: 'Chạy .NOISE & kiểm tra Input-Referred Noise / SNR.' }
      ]
    },
    {
      title: '3. PVT, Mismatch & Layout',
      items: [
        { id: 's8', text: 'Kiểm tra Corners (TT/FF/SS/SF/FS) + Temp (−40/27/125°C) + VDD ±10%.' },
        { id: 's9', text: 'Monte Carlo mismatch cho cặp vi sai, mirror và offset.' },
        { id: 's10', text: 'Common-centroid, dummy fingers, guard ring & EM dây nguồn.' },
        { id: 's11', text: 'Hoàn tất DRC, LVS clean & Post-Layout Extraction (PEX).' }
      ]
    }
  ];

  // Utility helpers
  const $ = (id) => document.getElementById(id);
  const num = (id, fallback = 0) => {
    const el = $(id);
    if (!el) return fallback;
    const v = parseFloat(el.value);
    return Number.isFinite(v) ? v : fallback;
  };
  const setText = (id, text) => {
    const el = $(id);
    if (el) el.textContent = text;
  };
  const setHtml = (id, html) => {
    const el = $(id);
    if (el) el.innerHTML = html;
  };

  function formatSI(value, unit, digits = 2) {
    if (!Number.isFinite(value)) return '—';
    if (value === 0) return `0 ${unit}`;
    const abs = Math.abs(value);
    if (abs >= 1e9) return `${(value / 1e9).toFixed(digits)} G${unit}`;
    if (abs >= 1e6) return `${(value / 1e6).toFixed(digits)} M${unit}`;
    if (abs >= 1e3) return `${(value / 1e3).toFixed(digits)} k${unit}`;
    if (abs >= 1) return `${value.toFixed(digits)} ${unit}`;
    if (abs >= 1e-3) return `${(value * 1e3).toFixed(digits)} m${unit}`;
    if (abs >= 1e-6) return `${(value * 1e6).toFixed(digits)} µ${unit}`;
    if (abs >= 1e-9) return `${(value * 1e9).toFixed(digits)} n${unit}`;
    if (abs >= 1e-12) return `${(value * 1e12).toFixed(digits)} p${unit}`;
    return `${(value * 1e15).toFixed(digits)} f${unit}`;
  }

  function bindInputs(ids, fn) {
    ids.forEach((id) => {
      const el = $(id);
      if (el) {
        el.addEventListener('input', fn);
        el.addEventListener('change', fn);
      }
    });
  }

  /* ------------------------------------------------------------------------
     TAB NAVIGATION
     ------------------------------------------------------------------------ */
  function initTabs() {
    const tabs = document.querySelectorAll('[data-lab-tab]');
    const panels = document.querySelectorAll('[data-lab-panel]');
    if (!tabs.length) return;

    function activate(tabId) {
      tabs.forEach((btn) => {
        const active = btn.dataset.labTab === tabId;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      panels.forEach((panel) => {
        panel.classList.toggle('is-active', panel.dataset.labPanel === tabId);
      });
      if (window.location.hash !== '#' + tabId) {
        history.replaceState(null, '', '#' + tabId);
      }
    }

    tabs.forEach((btn) => {
      btn.addEventListener('click', () => activate(btn.dataset.labTab));
    });

    const initialHash = window.location.hash.replace('#', '');
    if (initialHash && document.querySelector(`[data-lab-panel="${initialHash}"]`)) {
      activate(initialHash);
    }
  }

  /* ------------------------------------------------------------------------
     MODULE 1: MOSFET & gm/ID SIZING + ID-VDS PLOT
     ------------------------------------------------------------------------ */
  function initMosfetModule() {
    let mosType = 'nmos';
    const typeBtns = document.querySelectorAll('[data-mos-type]');
    const presetSel = $('mos-preset');

    function applyPreset() {
      const p = PROCESS_PRESETS[presetSel?.value || '180']?.[mosType];
      if (!p) return;
      $('mos-kn').value = p.kn;
      $('mos-vth').value = p.vth.toFixed(2);
      $('mos-l').value = p.l.toFixed(2);
      $('mos-lambda').value = p.lambda.toFixed(2);
      $('mos-vdd').value = p.vdd.toFixed(1);
      $('mos-vds').value = (p.vdd / 2).toFixed(2);
      update();
    }

    typeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        mosType = btn.dataset.mosType;
        typeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        applyPreset();
      });
    });

    if (presetSel) {
      presetSel.addEventListener('change', applyPreset);
    }

    function mosCurrent(wl, knA, vov, lambda, vds) {
      if (vov <= 0 || vds <= 0) return 0;
      const clm = 1 + lambda * vds;
      if (vds < vov) {
        return knA * wl * (vov * vds - 0.5 * vds * vds) * clm;
      }
      return 0.5 * knA * wl * vov * vov * clm;
    }

    function drawMosPlot(wl, knA, vov, lambda, vdsOp, vdd) {
      const svg = $('mos-plot-svg');
      if (!svg) return;

      const W = 600, H = 260;
      const padL = 58, padR = 20, padT = 18, padB = 38;
      const pw = W - padL - padR;
      const ph = H - padT - padB;

      const vovList = [vov * 0.5, vov * 0.75, vov, vov * 1.25, vov * 1.5];
      const maxId = Math.max(mosCurrent(wl, knA, vovList[vovList.length - 1], lambda, vdd) * 1.12, 1e-6);

      const xMap = (v) => padL + (v / vdd) * pw;
      const yMap = (i) => padT + ph - (i / maxId) * ph;

      let html = '';
      // Grid lines
      for (let k = 0; k <= 4; k++) {
        const y = padT + (k / 4) * ph;
        const val = maxId * (1 - k / 4);
        html += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="currentColor" stroke-opacity="0.12" stroke-dasharray="3 3"/>`;
        html += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="10" fill="currentColor" opacity="0.65">${formatSI(val, 'A', 1)}</text>`;
      }
      for (let k = 0; k <= 6; k++) {
        const v = (vdd * k) / 6;
        const x = xMap(v);
        html += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + ph}" stroke="currentColor" stroke-opacity="0.08"/>`;
        html += `<text x="${x}" y="${H - 16}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="currentColor" opacity="0.65">${v.toFixed(2)}V</text>`;
      }

      // Triode boundary parabola (VDS = Vov)
      let bPath = '';
      for (let s = 0; s <= 40; s++) {
        const v = (vdd * s) / 40;
        const ib = mosCurrent(wl, knA, v, lambda, v);
        if (ib > maxId) break;
        bPath += (s === 0 ? 'M' : 'L') + `${xMap(v).toFixed(1)},${yMap(ib).toFixed(1)} `;
      }
      html += `<path d="${bPath}" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.7"/>`;

      // Family curves
      vovList.forEach((vv, idx) => {
        const isMain = idx === 2;
        let d = '';
        const steps = 60;
        for (let s = 0; s <= steps; s++) {
          const v = (vdd * s) / steps;
          const idVal = mosCurrent(wl, knA, vv, lambda, v);
          d += (s === 0 ? 'M' : 'L') + `${xMap(v).toFixed(1)},${yMap(Math.min(idVal, maxId)).toFixed(1)} `;
        }
        const stroke = isMain ? 'var(--accent-primary)' : 'var(--accent-secondary)';
        const op = isMain ? '1' : '0.45';
        const sw = isMain ? '2.6' : '1.4';
        html += `<path d="${d}" fill="none" stroke="${stroke}" stroke-opacity="${op}" stroke-width="${sw}" stroke-linecap="round"/>`;
      });

      // Operating point marker
      const clampedVds = Math.max(0, Math.min(vdd, vdsOp));
      const idOp = mosCurrent(wl, knA, vov, lambda, clampedVds);
      const ox = xMap(clampedVds);
      const oy = yMap(Math.min(idOp, maxId));
      html += `<line x1="${ox}" y1="${oy}" x2="${ox}" y2="${padT + ph}" stroke="var(--accent-emerald)" stroke-opacity="0.5" stroke-dasharray="3 3"/>`;
      html += `<line x1="${padL}" y1="${oy}" x2="${ox}" y2="${oy}" stroke="var(--accent-emerald)" stroke-opacity="0.5" stroke-dasharray="3 3"/>`;
      html += `<circle cx="${ox}" cy="${oy}" r="5.5" fill="var(--accent-emerald)" stroke="#fff" stroke-width="1.5"/>`;

      // Axis label
      html += `<text x="${padL + pw / 2}" y="${H - 2}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" fill="currentColor" opacity="0.75">|V<tspan dy="2.5" font-size="7.5">DS</tspan><tspan dy="-2.5">| (V) — ${mosType.toUpperCase()}</tspan></text>`;
      svg.innerHTML = html;
    }

    function update() {
      const knA = num('mos-kn', 200) * 1e-6;
      const vth = num('mos-vth', 0.5);
      const idA = num('mos-id', 100) * 1e-6;
      const vov = num('mos-vov', 200) * 1e-3;
      const lUm = num('mos-l', 0.5);
      const lambda = num('mos-lambda', 0.1);
      const vds = num('mos-vds', 0.9);
      const vdd = Math.max(0.5, num('mos-vdd', 1.8));

      if (!(knA > 0 && idA > 0 && vov > 0 && lUm > 0)) return;

      const wl = (2 * idA) / (knA * vov * vov);
      const wUm = wl * lUm;
      const gm = (2 * idA) / vov;
      const gmId = 2 / vov;
      const ro = lambda > 0 ? 1 / (lambda * idA) : Infinity;
      const va = lambda > 0 ? 1 / lambda : Infinity;
      const av0 = Number.isFinite(ro) ? gm * ro : Infinity;
      const av0Db = Number.isFinite(av0) ? 20 * Math.log10(av0) : Infinity;

      // Rough fT estimate assuming Cox ~ 8.6 fF/um^2 (180nm) and scaling mobility
      const cox = 8.6e-3; // F/m^2
      const mu = knA / cox; // m^2/Vs
      const lM = lUm * 1e-6;
      const ft = (3 * mu * vov) / (4 * Math.PI * lM * lM);

      setText('mos-wl', wl.toFixed(1));
      setText('mos-w', `W = ${wUm.toFixed(2)} µm`);
      setText('mos-gm', formatSI(gm, 'S'));
      setHtml('mos-gmid', `g<sub>m</sub>/I<sub>D</sub> = ${gmId.toFixed(1)} V<sup>−1</sup>`);
      setText('mos-ro', Number.isFinite(ro) ? formatSI(ro, 'Ω') : '∞');
      setHtml('mos-va', Number.isFinite(va) ? `V<sub>A</sub> = ${va.toFixed(1)} V` : 'V<sub>A</sub> = ∞');
      setText('mos-av0', Number.isFinite(av0) ? `${av0.toFixed(1)} V/V` : '∞');
      setText('mos-av0-db', Number.isFinite(av0Db) ? `${av0Db.toFixed(1)} dB` : '∞ dB');
      setText('mos-vgs', `${(vth + vov).toFixed(3)} V`);
      setHtml('mos-vdsat', `V<sub>DSAT</sub> = ${vov.toFixed(3)} V`);
      setText('mos-ft', formatSI(ft, 'Hz', 1));

      const badge = $('mos-region-badge');
      if (badge) {
        if (vds >= vov) {
          badge.textContent = 'SATURATION';
          badge.className = 'tag tag-emerald';
        } else if (vds > 0) {
          badge.textContent = 'TRIODE / LINEAR';
          badge.className = 'tag tag-amber';
        } else {
          badge.textContent = 'CUTOFF';
          badge.className = 'tag tag-accent';
        }
      }

      drawMosPlot(wl, knA, vov, lambda, vds, vdd);
    }

    bindInputs(['mos-kn', 'mos-vth', 'mos-id', 'mos-vov', 'mos-l', 'mos-lambda', 'mos-vds', 'mos-vdd'], update);
    update();
  }

  /* ------------------------------------------------------------------------
     MODULE 2: BODE & STABILITY ANALYZER
     ------------------------------------------------------------------------ */
  function initBodeModule() {
    function evalTF(f, a0Db, fp1, fp2, fp3, fz1, ztype) {
      const a0 = Math.pow(10, a0Db / 20);
      let mag = a0;
      let phase = 0; // degrees

      const poles = [fp1, fp2, fp3].filter((p) => p > 0);
      poles.forEach((fp) => {
        const r = f / fp;
        mag /= Math.sqrt(1 + r * r);
        phase -= (Math.atan(r) * 180) / Math.PI;
      });

      if (fz1 > 0) {
        const rz = f / fz1;
        mag *= Math.sqrt(1 + rz * rz);
        const zPhase = (Math.atan(rz) * 180) / Math.PI;
        phase += ztype === 'rhp' ? -zPhase : zPhase;
      }

      return { magDb: 20 * Math.log10(Math.max(mag, 1e-12)), phase };
    }

    function update() {
      const a0Db = num('bode-a0', 70);
      const fp1 = num('bode-fp1', 10) * 1e3; // kHz -> Hz
      const fp2 = num('bode-fp2', 60) * 1e6; // MHz -> Hz
      const fp3 = num('bode-fp3', 0) * 1e6;
      const fz1 = num('bode-fz1', 120) * 1e6;
      const ztype = $('bode-ztype')?.value || 'rhp';

      const fMinLog = 1; // 10 Hz
      const fMaxLog = 10; // 10 GHz
      const N = 240;

      const pts = [];
      let fu = null, pm = null;
      let f180 = null, gm = null;

      for (let i = 0; i <= N; i++) {
        const logF = fMinLog + ((fMaxLog - fMinLog) * i) / N;
        const f = Math.pow(10, logF);
        const { magDb, phase } = evalTF(f, a0Db, fp1, fp2, fp3, fz1, ztype);
        pts.push({ logF, f, magDb, phase });

        if (i > 0) {
          const prev = pts[i - 1];
          if (fu === null && prev.magDb >= 0 && magDb < 0) {
            const t = prev.magDb / (prev.magDb - magDb);
            fu = Math.pow(10, prev.logF + t * (logF - prev.logF));
            pm = 180 + (prev.phase + t * (phase - prev.phase));
          }
          if (f180 === null && prev.phase >= -180 && phase < -180) {
            const t = (prev.phase + 180) / (prev.phase - phase);
            f180 = Math.pow(10, prev.logF + t * (logF - prev.logF));
            gm = -(prev.magDb + t * (magDb - prev.magDb));
          }
        }
      }

      const gbwIdeal = Math.pow(10, a0Db / 20) * fp1;
      setText('bode-fu', fu ? formatSI(fu, 'Hz', 2) : '—');
      setHtml('bode-gbw', `A<sub>0</sub>·f<sub>p1</sub> = ${formatSI(gbwIdeal, 'Hz', 1)}`);
      setText('bode-pm', pm !== null ? `${pm.toFixed(1)}°` : '—');
      setText('bode-pm-note', fu ? `tại ${formatSI(fu, 'Hz', 1)}` : 'không cắt 0 dB');
      setText('bode-gm', gm !== null ? `${gm.toFixed(1)} dB` : '> 40 dB');
      setText('bode-f180', f180 ? `tại ${formatSI(f180, 'Hz', 1)}` : 'pha chưa đạt −180°');

      const pmEl = $('bode-pm');
      const statusEl = $('bode-status');
      if (pm !== null && statusEl && pmEl) {
        pmEl.classList.remove('readout-ok', 'readout-warn', 'readout-bad');
        if (pm >= 60) {
          pmEl.classList.add('readout-ok');
          statusEl.textContent = 'ỔN ĐỊNH TỐT (PM ≥ 60°)';
          statusEl.className = 'tag tag-emerald';
        } else if (pm >= 45) {
          pmEl.classList.add('readout-warn');
          statusEl.textContent = 'CHẤP NHẬN / HƠI RING';
          statusEl.className = 'tag tag-amber';
        } else {
          pmEl.classList.add('readout-bad');
          statusEl.textContent = pm < 0 ? 'KHÔNG ỔN ĐỊNH' : 'CẢNH BÁO DAO ĐỘNG';
          statusEl.className = 'tag tag-amber';
        }
      }

      drawBodePlot(pts, fu, f180, fMinLog, fMaxLog);
    }

    function drawBodePlot(pts, fu, f180, fMinLog, fMaxLog) {
      const svg = $('bode-plot-svg');
      if (!svg) return;

      const W = 640, H = 310;
      const padL = 52, padR = 20, padT = 16, padB = 42;
      const pw = W - padL - padR;
      const ph = H - padT - padB;
      const splitY = padT + ph * 0.48;
      const magH = ph * 0.44;
      const phaseTop = splitY + 14;
      const phaseH = ph * 0.46;

      const magMin = -40, magMax = 100;
      const phMin = -270, phMax = 0;

      const xMap = (logF) => padL + ((logF - fMinLog) / (fMaxLog - fMinLog)) * pw;
      const yMag = (db) => padT + magH - ((Math.max(magMin, Math.min(magMax, db)) - magMin) / (magMax - magMin)) * magH;
      const yPh = (deg) => phaseTop + phaseH - ((Math.max(phMin, Math.min(phMax, deg)) - phMin) / (phMax - phMin)) * phaseH;

      let html = '';
      // Frequency vertical grid
      const freqLabels = { 1: '10', 2: '100', 3: '1k', 4: '10k', 5: '100k', 6: '1M', 7: '10M', 8: '100M', 9: '1G', 10: '10G' };
      for (let lf = fMinLog; lf <= fMaxLog; lf++) {
        const x = xMap(lf);
        html += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${phaseTop + phaseH}" stroke="currentColor" stroke-opacity="0.08"/>`;
        html += `<text x="${x}" y="${H - 22}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="currentColor" opacity="0.65">${freqLabels[lf]}</text>`;
      }

      // Mag horizontal grid
      [-40, 0, 40, 80].forEach((db) => {
        const y = yMag(db);
        const isZero = db === 0;
        html += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="${isZero ? 'var(--accent-emerald)' : 'currentColor'}" stroke-opacity="${isZero ? '0.65' : '0.1'}" ${isZero ? 'stroke-dasharray="4 3"' : ''}/>`;
        html += `<text x="${padL - 8}" y="${y + 3.5}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" fill="currentColor" opacity="0.65">${db}dB</text>`;
      });

      // Phase horizontal grid
      [0, -90, -180, -270].forEach((deg) => {
        const y = yPh(deg);
        const is180 = deg === -180;
        html += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="${is180 ? 'var(--accent-emerald)' : 'currentColor'}" stroke-opacity="${is180 ? '0.65' : '0.1'}" ${is180 ? 'stroke-dasharray="4 3"' : ''}/>`;
        html += `<text x="${padL - 8}" y="${y + 3.5}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9.5" fill="currentColor" opacity="0.65">${deg}°</text>`;
      });

      // Curves
      let magPath = '', phPath = '';
      pts.forEach((p, idx) => {
        const cmd = idx === 0 ? 'M' : 'L';
        magPath += `${cmd}${xMap(p.logF).toFixed(1)},${yMag(p.magDb).toFixed(1)} `;
        phPath += `${cmd}${xMap(p.logF).toFixed(1)},${yPh(p.phase).toFixed(1)} `;
      });

      html += `<path d="${magPath}" fill="none" stroke="var(--accent-primary)" stroke-width="2.4" stroke-linecap="round"/>`;
      html += `<path d="${phPath}" fill="none" stroke="var(--accent-secondary)" stroke-width="2.2" stroke-linecap="round"/>`;

      if (fu) {
        const x = xMap(Math.log10(fu));
        html += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${phaseTop + phaseH}" stroke="var(--accent-primary)" stroke-opacity="0.4" stroke-dasharray="3 3"/>`;
        html += `<circle cx="${x}" cy="${yMag(0)}" r="4" fill="var(--accent-primary)"/>`;
      }
      if (f180) {
        const x = xMap(Math.log10(f180));
        html += `<circle cx="${x}" cy="${yPh(-180)}" r="4" fill="var(--accent-emerald)"/>`;
      }

      html += `<text x="${padL + pw / 2}" y="${H - 6}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="currentColor" opacity="0.55">Frequency (Hz)</text>`;
      svg.innerHTML = html;
    }

    bindInputs(['bode-a0', 'bode-fp1', 'bode-fp2', 'bode-fp3', 'bode-fz1', 'bode-ztype'], update);
    update();
  }

  /* ------------------------------------------------------------------------
     MODULE 3: TWO-STAGE MILLER OTA & CURRENT MIRROR
     ------------------------------------------------------------------------ */
  function initBlocksModule() {
    function updateOta() {
      const gbw = num('ota-gbw', 50) * 1e6;
      const cl = num('ota-cl', 5) * 1e-12;
      const sr = num('ota-sr', 40) * 1e6; // V/us -> V/s
      const vov1 = num('ota-vov1', 150) * 1e-3;
      const vdd = num('ota-vdd', 1.8);
      const ratio = Math.max(0.15, num('ota-ratio', 0.3));

      const cc = Math.max(ratio * cl, 0.22 * cl);
      const gm1 = 2 * Math.PI * gbw * cc;
      const iTailSr = sr * cc;
      const iTailGm = gm1 * vov1; // since gm1 = Itail / Vov1 for diff pair
      const iTail = Math.max(iTailSr, iTailGm);
      const gm6 = 10 * gm1; // place p2 >= 3*GBW & push RHP zero out
      const rz = (cl + cc) / (gm6 * cc);
      const i2 = (gm6 * (vov1 * 1.2)) / 2; // estimate stage 2 branch current
      const pd = (iTail + i2) * vdd;

      setText('ota-cc', formatSI(cc, 'F', 2));
      setText('ota-itail', formatSI(iTail, 'A', 1));
      setText('ota-gm1', formatSI(gm1, 'S', 2));
      setText('ota-gm6', formatSI(gm6, 'S', 2));
      setText('ota-rz', formatSI(rz, 'Ω', 2));
      setText('ota-pd', formatSI(pd, 'W', 2));
      setHtml('ota-i2', `I<sub>2</sub> ≈ ${formatSI(i2, 'A', 1)}`);
    }

    function updateMirror() {
      const iRef = num('cm-iref', 20) * 1e-6;
      const m = num('cm-m', 4);
      const vth = num('cm-vth', 0.5);
      const vov = num('cm-vov', 200) * 1e-3;
      const lambda = num('cm-lambda', 0.1);
      const gmro = num('cm-gmro', 40);

      const iOut = iRef * m;
      const ro = lambda > 0 ? 1 / (lambda * iOut) : Infinity;
      const routCasc = Number.isFinite(ro) ? gmro * ro : Infinity;

      setText('cm-iout', formatSI(iOut, 'A', 1));
      setText('cm-vgs', `${(vth + vov).toFixed(3)} V`);
      setText('cm-simple-vmin', `${vov.toFixed(2)} V`);
      setText('cm-simple-rout', formatSI(ro, 'Ω', 1));
      setText('cm-casc-vmin', `${(vth + 2 * vov).toFixed(2)} V`);
      setText('cm-casc-rout', formatSI(routCasc, 'Ω', 1));
      setText('cm-ws-vmin', `${(2 * vov).toFixed(2)} V`);
      setText('cm-ws-rout', formatSI(routCasc, 'Ω', 1));
    }

    bindInputs(['ota-gbw', 'ota-cl', 'ota-sr', 'ota-vov1', 'ota-vdd', 'ota-ratio'], updateOta);
    bindInputs(['cm-iref', 'cm-m', 'cm-vth', 'cm-vov', 'cm-lambda', 'cm-gmro'], updateMirror);
    updateOta();
    updateMirror();
  }

  /* ------------------------------------------------------------------------
     MODULE 4: NOISE & kT/C BUDGET
     ------------------------------------------------------------------------ */
  function initNoiseModule() {
    function updateThermal() {
      const T = num('nz-temp', 300);
      const R = num('nz-r', 10) * 1e3;
      const gm = num('nz-gm', 1) * 1e-3;
      const gamma = num('nz-gamma', 0.67);
      const bw = num('nz-bw', 10) * 1e6;
      const neb = parseFloat($('nz-bwtype')?.value || '1.5708');

      const resDens = Math.sqrt(4 * K_B * T * R); // V/sqrt(Hz)
      const mosDens = Math.sqrt((4 * K_B * T * gamma) / gm);
      const effBw = bw * neb;
      const resRms = resDens * Math.sqrt(effBw);
      const mosRms = mosDens * Math.sqrt(effBw);

      const sqrtHz = '<span class="math-sqrt"><span class="rad">√</span><span class="radicand">Hz</span></span>';
      setHtml('nz-res-dens', `${(resDens * 1e9).toFixed(2)} nV/${sqrtHz}`);
      setText('nz-res-rms', `RMS: ${formatSI(resRms, 'V', 2)}`);
      setHtml('nz-mos-dens', `${(mosDens * 1e9).toFixed(2)} nV/${sqrtHz}`);
      setText('nz-mos-rms', `RMS: ${formatSI(mosRms, 'V', 2)}`);
    }

    function updateKtc() {
      const T = num('nz-temp', 300);
      const C = num('ktc-c', 1.0) * 1e-12;
      const vpp = num('ktc-vpp', 1.2);
      if (!(C > 0 && vpp > 0)) return;

      const vrms = Math.sqrt((K_B * T) / C);
      const vsigRms = vpp / (2 * Math.SQRT2);
      const snr = 20 * Math.log10(vsigRms / vrms);
      const enob = (snr - 1.76) / 6.02;

      setText('ktc-vrms', formatSI(vrms, 'V', 2));
      setText('ktc-snr', `${snr.toFixed(1)} dB`);
      setText('ktc-enob', `${enob.toFixed(1)} bits`);
    }

    bindInputs(['nz-temp', 'nz-r', 'nz-gm', 'nz-gamma', 'nz-bw', 'nz-bwtype'], () => {
      updateThermal();
      updateKtc();
    });
    bindInputs(['ktc-c', 'ktc-vpp'], updateKtc);
    updateThermal();
    updateKtc();
  }

  /* ------------------------------------------------------------------------
     MODULE 5: PELGROM MISMATCH & METAL WIRE PARASITICS
     ------------------------------------------------------------------------ */
  function initLayoutModule() {
    function updateMismatch() {
      const avt = num('mm-avt', 5); // mV*um
      const abeta = num('mm-abeta', 1.5); // %*um
      const w = num('mm-w', 10);
      const l = num('mm-l', 1);
      const area = w * l;
      if (!(area > 0)) return;

      const svt = avt / Math.sqrt(area);
      const sbeta = abeta / Math.sqrt(area);

      setText('mm-svt', `${svt.toFixed(2)} mV`);
      setText('mm-svt3', `3σ = ${(3 * svt).toFixed(2)} mV`);
      setText('mm-sbeta', `${sbeta.toFixed(2)} %`);
      setHtml('mm-area', `W·L = ${area.toFixed(2)} µm<sup>2</sup>`);
    }

    function updateWire() {
      const rs = num('mw-rs', 0.08);
      const cUnit = num('mw-cpa', 0.2) * 1e-15; // fF/um -> F/um
      const len = num('mw-len', 500);
      const w = num('mw-w', 1);
      const i = num('mw-i', 1) * 1e-3; // mA -> A
      const jMax = num('mw-jmax', 1); // mA/um

      if (!(len > 0 && w > 0)) return;
      const sq = len / w;
      const R = rs * sq;
      const C = cUnit * len;
      const ir = i * R;
      const delay = 0.5 * R * C;
      const j = (i * 1e3) / w; // mA/um

      setText('mw-r', formatSI(R, 'Ω', 2));
      setText('mw-sq', `${sq.toFixed(0)} squares`);
      setText('mw-ir', formatSI(ir, 'V', 2));
      setText('mw-c', formatSI(C, 'F', 2));
      setText('mw-delay', `0.5·R·C = ${formatSI(delay, 's', 2)}`);
      setHtml('mw-j', `${j.toFixed(2)} mA/µm`);

      const em = $('mw-em-badge');
      if (em) {
        if (j <= jMax * 0.8) {
          em.textContent = 'EM OK';
          em.className = 'tag tag-emerald';
        } else if (j <= jMax) {
          em.textContent = 'GẦN GIỚI HẠN';
          em.className = 'tag tag-amber';
        } else {
          em.textContent = 'VI PHẠM EM!';
          em.className = 'tag tag-amber';
        }
      }
    }

    bindInputs(['mm-avt', 'mm-abeta', 'mm-w', 'mm-l'], updateMismatch);
    bindInputs(['mw-rs', 'mw-cpa', 'mw-len', 'mw-w', 'mw-i', 'mw-jmax'], updateWire);
    updateMismatch();
    updateWire();
  }

  /* ------------------------------------------------------------------------
     MODULE 6: SPICE NETLIST GENERATOR
     ------------------------------------------------------------------------ */
  function initSpiceModule() {
    let currentNetlist = '';
    let currentFilename = 'testbench.cir';

    function buildNetlist() {
      const tpl = $('sp-template')?.value || 'iv';
      const vdd = num('sp-vdd', 1.8).toFixed(2);
      const w = num('sp-w', 10);
      const l = num('sp-l', 0.5);
      const cl = num('sp-cl', 2);
      const ib = num('sp-ibias', 100);
      const vcm = num('sp-vcm', 0.85).toFixed(2);

      const header = `* Analog IC Design Lab — Auto-generated SPICE Testbench
* Compatible with LTspice (macOS) & ngspice
.model nch nmos (level=1 vto=0.50 kp=200u lambda=0.10)
.model pch pmos (level=1 vto=-0.52 kp=70u lambda=0.12)
`;

      if (tpl === 'iv') {
        currentFilename = 'mosfet_iv_sweep.cir';
        return `${header}
VDS d 0 DC 0.9
VGS g 0 DC ${vcm}
M1 d g 0 0 nch W=${w}u L=${l}u

.dc VDS 0 ${vdd} 0.02 VGS 0.5 1.5 0.25
.op
.end`;
      }

      if (tpl === 'cs') {
        currentFilename = 'cs_amp_testbench.cir';
        return `${header}
VDD vdd 0 DC ${vdd}
VIN in 0 DC ${vcm} AC 1 SIN(${vcm} 10m 1Meg)
IBIAS vdd out DC ${ib}u
M1 out in 0 0 nch W=${w}u L=${l}u
CL out 0 ${cl}p

.op
.ac dec 40 100 10G
.meas ac A0 find vdb(out) at=100
.meas ac GBW when vdb(out)=0
.meas ac PM find vp(out) when vdb(out)=0
.tran 0.1n 5u
.end`;
      }

      if (tpl === 'diff') {
        currentFilename = 'diff_pair_testbench.cir';
        return `${header}
VDD vdd 0 DC ${vdd}
VCM cm 0 DC ${vcm}
VINP inp cm DC 0 AC 0.5
VINN inn cm DC 0 AC -0.5

RD1 vdd outn 10k
RD2 vdd outp 10k
M1 outn inp tail 0 nch W=${w}u L=${l}u
M2 outp inn tail 0 nch W=${w}u L=${l}u
ITAIL tail 0 DC ${ib}u
CL1 outn 0 ${cl}p
CL2 outp 0 ${cl}p

.op
.ac dec 40 100 10G
.meas ac Adm find vdb(outp,outn) at=100
.end`;
      }

      currentFilename = 'miller_ota_stability.cir';
      return `${header}
VDD vdd 0 DC ${vdd}
VCM cm 0 DC ${vcm}
VINP inp cm DC 0 AC 0.5
VINN inn cm DC 0 AC -0.5
IBIAS vdd nbias DC ${ib}u

* Stage 1: Differential Pair + Active Mirror Load
M3 n1 n1 vdd vdd pch W=${w * 2}u L=${l}u
M4 n2 n1 vdd vdd pch W=${w * 2}u L=${l}u
M1 n1 inp tail 0 nch W=${w}u L=${l}u
M2 n2 inn tail 0 nch W=${w}u L=${l}u
M5 tail nbias 0 0 nch W=${w * 2}u L=${l}u

* Stage 2: Common-Source + Miller Compensation
M6 out n2 vdd vdd pch W=${w * 6}u L=${l}u
M7 out nbias 0 0 nch W=${w * 4}u L=${l}u
RZ n2 ncomp 1.5k
CC ncomp out ${(cl * 0.3).toFixed(2)}p
CL out 0 ${cl}p

* Bias diode
M0 nbias nbias 0 0 nch W=${w * 2}u L=${l}u

.op
.ac dec 50 10 10G
.meas ac A0 find vdb(out) at=10
.meas ac FU when vdb(out)=0
.meas ac PM find (180+vp(out)) when vdb(out)=0
.end`;
    }

    function update() {
      currentNetlist = buildNetlist();
      setText('sp-filename', currentFilename);
      setText('sp-output', currentNetlist);
    }

    $('sp-copy-btn')?.addEventListener('click', () => {
      if (window.SiteUI) {
        window.SiteUI.copyText(currentNetlist, `Đã sao chép ${currentFilename}!`);
      }
    });

    $('sp-download-btn')?.addEventListener('click', () => {
      const blob = new Blob([currentNetlist], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = currentFilename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      if (window.SiteUI) window.SiteUI.showToast(`Đã tải ${currentFilename}`);
    });

    bindInputs(['sp-template', 'sp-vdd', 'sp-w', 'sp-l', 'sp-cl', 'sp-ibias', 'sp-vcm'], update);
    update();
  }

  /* ------------------------------------------------------------------------
     MODULE 7: CONVERTERS & SIGN-OFF CHECKLIST
     ------------------------------------------------------------------------ */
  function initConvertersAndChecklist() {
    // RC
    function updateRC() {
      const r = num('rc-r', 10) * 1e3;
      const c = num('rc-c', 15.9) * 1e-12;
      if (!(r > 0 && c > 0)) return;
      const tau = r * c;
      const fc = 1 / (2 * Math.PI * tau);
      setText('rc-fc', formatSI(fc, 'Hz', 2));
      setText('rc-tau', `τ = ${formatSI(tau, 's', 2)}`);
    }
    bindInputs(['rc-r', 'rc-c'], updateRC);
    updateRC();

    // Gain <-> dB
    let updatingDb = false;
    const fromGain = () => {
      if (updatingDb) return;
      updatingDb = true;
      const g = num('db-gain', 0);
      if (g > 0) {
        const dbV = 20 * Math.log10(g);
        $('db-value').value = dbV.toFixed(2);
        setText('db-power', `${(10 * Math.log10(g)).toFixed(2)} dB`);
        setText('db-note', `${g.toFixed(2)} V/V = ${dbV.toFixed(2)} dB`);
      }
      updatingDb = false;
    };
    const fromDb = () => {
      if (updatingDb) return;
      updatingDb = true;
      const db = num('db-value', 0);
      const g = Math.pow(10, db / 20);
      $('db-gain').value = g.toFixed(3);
      setText('db-power', `${(db / 2).toFixed(2)} dB`);
      setText('db-note', `${db.toFixed(2)} dB = ${g.toFixed(2)} V/V`);
      updatingDb = false;
    };
    $('db-gain')?.addEventListener('input', fromGain);
    $('db-value')?.addEventListener('input', fromDb);
    fromGain();

    // Settling time
    function updateSettling() {
      const bw = num('st-bw', 50) * 1e6;
      const errPct = num('st-err', 0.1);
      if (!(bw > 0 && errPct > 0 && errPct < 100)) return;
      const tau = 1 / (2 * Math.PI * bw);
      const n = Math.log(100 / errPct);
      setText('st-time', formatSI(n * tau, 's', 2));
      setText('st-n', `N = ln(1/ε) = ${n.toFixed(2)} τ`);
    }
    bindInputs(['st-bw', 'st-err'], updateSettling);
    updateSettling();

    // Checklist with localStorage persistence
    const container = $('chk-container');
    if (!container) return;

    let state = {};
    try {
      state = JSON.parse(localStorage.getItem(CHECKLIST_KEY) || '{}') || {};
    } catch {
      state = {};
    }

    function saveState() {
      try {
        localStorage.setItem(CHECKLIST_KEY, JSON.stringify(state));
      } catch {
        // ignore storage quota errors
      }
    }

    function updateProgress() {
      const allIds = SIGNOFF_GROUPS.flatMap((g) => g.items.map((i) => i.id));
      const doneCount = allIds.filter((id) => state[id]).length;
      const pct = allIds.length ? (doneCount / allIds.length) * 100 : 0;
      setText('chk-summary', `${doneCount} / ${allIds.length} hoàn thành`);
      const fill = $('chk-progress-fill');
      if (fill) fill.style.width = `${pct.toFixed(1)}%`;
    }

    function renderChecklist() {
      container.innerHTML = SIGNOFF_GROUPS.map(
        (group) => `
        <div class="lab-checklist-group">
          <h3 style="margin:0 0 0.5rem;font-size:0.95rem;font-weight:700;color:var(--text-primary);">${group.title}</h3>
          ${group.items
            .map(
              (item) => `
              <label class="lab-check-item ${state[item.id] ? 'is-done' : ''}">
                <input type="checkbox" data-chk-id="${item.id}" ${state[item.id] ? 'checked' : ''}>
                <span>${item.text}</span>
              </label>`
            )
            .join('')}
        </div>`
      ).join('');

      container.querySelectorAll('[data-chk-id]').forEach((cb) => {
        cb.addEventListener('change', () => {
          state[cb.dataset.chkId] = cb.checked;
          cb.closest('.lab-check-item')?.classList.toggle('is-done', cb.checked);
          saveState();
          updateProgress();
        });
      });

      updateProgress();
    }

    $('chk-reset-btn')?.addEventListener('click', () => {
      state = {};
      saveState();
      renderChecklist();
      if (window.SiteUI) window.SiteUI.showToast('Đã đặt lại checklist Sign-off');
    });

    renderChecklist();
  }

  function renderGuides() {
    const guides = window.LAB_GUIDES;
    if (!guides) return;

    document.querySelectorAll('[data-guide]').forEach((host) => {
      const key = host.dataset.guide;
      const g = guides[key];
      if (!g) return;

      host.innerHTML = `
        <article class="lab-guide-card">
          <div class="lab-guide-header">
            <h3 class="lab-guide-title">
              <i data-lucide="book-open" style="width:16px;height:16px;color:var(--accent-primary);"></i>
              <span>${g.title}</span>
            </h3>
            <span class="tag ${g.badgeClass || 'tag-accent'}">${g.badge}</span>
          </div>

          <div class="lab-guide-grid">
            <div>
              <h4 class="lab-guide-col-title">Vai trò &amp; ý nghĩa trong Analog IC</h4>
              <p class="lab-guide-text">${g.role}</p>
            </div>

            <div>
              <h4 class="lab-guide-col-title">Các công thức cốt lõi</h4>
              <div class="lab-formula-list">
                ${g.formulas
                  .map(
                    (f) => `
                    <div class="lab-formula-item">
                      <div class="math-expr">${f.expr}</div>
                      <small>${f.note}</small>
                    </div>`
                  )
                  .join('')}
              </div>
            </div>

            <div>
              <h4 class="lab-guide-col-title">Các bước thực hiện tính toán</h4>
              <ol class="lab-steps">
                ${g.steps.map((s) => `<li>${s}</li>`).join('')}
              </ol>
            </div>
          </div>

          <div class="lab-glossary">
            <h4 class="lab-glossary-title">
              <i data-lucide="list-checks" style="width:15px;height:15px;"></i>
              Chú giải chi tiết các tham số &amp; đại lượng
            </h4>
            <div class="lab-glossary-grid">
              ${g.glossary
                .map(
                  (item) => `
                  <div class="lab-glossary-item">
                    <div class="lab-glossary-head">
                      <div>
                        <span class="lab-glossary-sym">${item.sym}</span>
                        <span class="lab-glossary-name">— ${item.name}</span>
                      </div>
                      <span class="tag">${item.unit}</span>
                    </div>
                    <p class="lab-glossary-desc">${item.desc}</p>
                  </div>`
                )
                .join('')}
            </div>
          </div>
        </article>`;
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderGuides();
    initTabs();
    initMosfetModule();
    initBodeModule();
    initBlocksModule();
    initNoiseModule();
    initLayoutModule();
    initSpiceModule();
    initConvertersAndChecklist();

    if (window.SiteUI) {
      window.SiteUI.refreshIcons();
      window.SiteUI.observeReveals();
    }
  });
})();
