/* Page script: tools.html
   Analog / Mixed-Signal IC quick calculators + curated resource library. */
(function () {
  const data = window.SITE_DATA;

  function formatSI(value, unit) {
    if (!Number.isFinite(value) || value === 0) return `0 ${unit}`;
    const abs = Math.abs(value);
    if (abs >= 1e9) return `${(value / 1e9).toFixed(3)} G${unit}`;
    if (abs >= 1e6) return `${(value / 1e6).toFixed(3)} M${unit}`;
    if (abs >= 1e3) return `${(value / 1e3).toFixed(3)} k${unit}`;
    if (abs >= 1) return `${value.toFixed(3)} ${unit}`;
    if (abs >= 1e-3) return `${(value * 1e3).toFixed(3)} m${unit}`;
    if (abs >= 1e-6) return `${(value * 1e6).toFixed(3)} µ${unit}`;
    if (abs >= 1e-9) return `${(value * 1e9).toFixed(3)} n${unit}`;
    return `${(value * 1e12).toFixed(3)} p${unit}`;
  }

  function initRCCalculator() {
    const rInput = document.getElementById('rc-r');
    const cInput = document.getElementById('rc-c');
    const fcOut = document.getElementById('rc-fc');
    const tauOut = document.getElementById('rc-tau');
    const wcOut = document.getElementById('rc-wc');

    if (!rInput || !cInput) return;

    const update = () => {
      const rOhm = parseFloat(rInput.value) * 1e3; // kOhm -> Ohm
      const cFarad = parseFloat(cInput.value) * 1e-12; // pF -> F
      if (!(rOhm > 0 && cFarad > 0)) {
        fcOut.textContent = '—';
        tauOut.textContent = '—';
        wcOut.textContent = '—';
        return;
      }
      const tau = rOhm * cFarad;
      const wc = 1 / tau;
      const fc = wc / (2 * Math.PI);
      fcOut.textContent = formatSI(fc, 'Hz');
      tauOut.textContent = formatSI(tau, 's');
      wcOut.textContent = formatSI(wc, 'rad/s');
    };

    rInput.addEventListener('input', update);
    cInput.addEventListener('input', update);
    update();
  }

  function initDBConverter() {
    const gainInput = document.getElementById('db-gain');
    const dbInput = document.getElementById('db-value');
    const dbPowerOut = document.getElementById('db-power');
    const modeNote = document.getElementById('db-note');

    if (!gainInput || !dbInput) return;

    let updating = false;
    const fromGain = () => {
      if (updating) return;
      updating = true;
      const g = parseFloat(gainInput.value);
      if (g > 0) {
        const dbV = 20 * Math.log10(g);
        const dbP = 10 * Math.log10(g);
        dbInput.value = dbV.toFixed(2);
        dbPowerOut.textContent = `${dbP.toFixed(2)} dB`;
        modeNote.textContent = `${g.toFixed(3)} V/V ≈ ${dbV.toFixed(2)} dB (điện áp)`;
      } else {
        dbPowerOut.textContent = '—';
        modeNote.textContent = 'Nhập hệ số > 0';
      }
      updating = false;
    };

    const fromDB = () => {
      if (updating) return;
      updating = true;
      const db = parseFloat(dbInput.value);
      if (Number.isFinite(db)) {
        const g = Math.pow(10, db / 20);
        gainInput.value = g.toFixed(3);
        dbPowerOut.textContent = `${(db / 2).toFixed(2)} dB`;
        modeNote.textContent = `${db.toFixed(2)} dB ≈ ${g.toFixed(3)} V/V`;
      }
      updating = false;
    };

    gainInput.addEventListener('input', fromGain);
    dbInput.addEventListener('input', fromDB);
    fromGain();
  }

  function initMOSCalculator() {
    const idInput = document.getElementById('mos-id'); // uA
    const vovInput = document.getElementById('mos-vov'); // mV
    const lambdaInput = document.getElementById('mos-lambda'); // 1/V
    const gmOut = document.getElementById('mos-gm');
    const roOut = document.getElementById('mos-ro');
    const gainOut = document.getElementById('mos-gain');

    if (!idInput || !vovInput || !lambdaInput) return;

    const update = () => {
      const id = parseFloat(idInput.value) * 1e-6;
      const vov = parseFloat(vovInput.value) * 1e-3;
      const lambda = parseFloat(lambdaInput.value);

      if (!(id > 0 && vov > 0 && lambda > 0)) {
        gmOut.textContent = '—';
        roOut.textContent = '—';
        gainOut.textContent = '—';
        return;
      }

      const gm = (2 * id) / vov;
      const ro = 1 / (lambda * id);
      const intrinsicGain = gm * ro;
      const gainDb = 20 * Math.log10(intrinsicGain);

      gmOut.textContent = formatSI(gm, 'S');
      roOut.textContent = formatSI(ro, 'Ω');
      gainOut.textContent = `${intrinsicGain.toFixed(1)} V/V (${gainDb.toFixed(1)} dB)`;
    };

    idInput.addEventListener('input', update);
    vovInput.addEventListener('input', update);
    lambdaInput.addEventListener('input', update);
    update();
  }

  function renderResources() {
    const el = document.getElementById('tools-resources');
    if (!el) return;
    el.innerHTML = data.resources
      .map(
        (group, idx) => `
        <article class="surface-card p-card reveal reveal-d${idx + 1}">
          <div class="flex-wrap-row mb-4" style="gap:0.75rem;">
            <div class="icon-box icon-box-${group.tone}">
              <i data-lucide="${group.icon}" style="width:18px;height:18px;"></i>
            </div>
            <h3 style="margin:0;font-size:1.05rem;font-weight:700;">${group.group}</h3>
          </div>
          <ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:0.75rem;">
            ${group.items
              .map(
                (item) => `
                <li class="flex-between" style="align-items:flex-start;gap:0.75rem;padding-bottom:0.7rem;border-bottom:1px solid var(--border-subtle);">
                  <span class="secondary-text" style="font-size:0.88rem;line-height:1.45;">${item.name}</span>
                  <span class="tag" style="flex-shrink:0;">${item.tag}</span>
                </li>`
              )
              .join('')}
          </ul>
        </article>`
      )
      .join('');
  }

  document.addEventListener('DOMContentLoaded', () => {
    initRCCalculator();
    initDBConverter();
    initMOSCalculator();
    renderResources();

    if (window.SiteUI) {
      window.SiteUI.refreshIcons();
      window.SiteUI.observeReveals();
    }
  });
})();
