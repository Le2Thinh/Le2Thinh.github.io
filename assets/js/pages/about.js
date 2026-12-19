/* Page script: about.html */
(function () {
  const data = window.SITE_DATA;
  const toneTag = {
    indigo: 'tag-accent',
    cyan: 'tag-cyan',
    emerald: 'tag-emerald',
    amber: 'tag-amber'
  };

  document.addEventListener('DOMContentLoaded', () => {
    const bioEl = document.getElementById('about-bio');
    if (bioEl) {
      bioEl.innerHTML = data.profile.aboutParagraphs
        .map((p) => `<p class="secondary-text" style="margin:0 0 1rem;line-height:1.75;">${p}</p>`)
        .join('');
    }

    const specsEl = document.getElementById('about-specs');
    if (specsEl) {
      specsEl.innerHTML = data.profile.quickSpecs
        .map(
          (s) => `
          <div class="surface-card p-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:1.1rem;">
            <div class="icon-box icon-box-${s.tone}">
              <i data-lucide="${s.icon}" style="width:18px;height:18px;"></i>
            </div>
            <div>
              <div style="font-weight:600;font-size:1rem;">${s.label}</div>
              <div class="muted-text" style="font-size:0.8rem;margin-top:0.15rem;">${s.sub}</div>
            </div>
          </div>`
        )
        .join('');
    }

    const roadmapEl = document.getElementById('about-roadmap');
    if (roadmapEl) {
      roadmapEl.innerHTML = data.roadmap
        .map(
          (item, idx) => `
          <article class="surface-card p-card timeline-item reveal reveal-d${idx + 1}">
            <div class="flex-between mb-2" style="flex-wrap:wrap;">
              <span class="font-mono" style="font-size:0.76rem;color:var(--accent-primary);font-weight:600;">${item.phase}</span>
              <span class="tag ${toneTag[item.tone] || 'tag-accent'}">${item.status}</span>
            </div>
            <h3 style="margin:0.2rem 0 0.5rem;font-size:1.15rem;font-weight:700;">${item.title}</h3>
            <p class="secondary-text" style="font-size:0.92rem;margin:0 0 0.9rem;">${item.description}</p>
            <div class="flex-wrap-row" style="gap:0.4rem;">
              ${item.milestones.map((m) => `<span class="tag">${m}</span>`).join('')}
            </div>
          </article>`
        )
        .join('');
    }

    const methodsEl = document.getElementById('about-methods');
    if (methodsEl) {
      methodsEl.innerHTML = data.learningMethods
        .map(
          (m, idx) => `
          <article class="surface-card is-interactive p-card reveal reveal-d${idx + 1}">
            <div class="font-mono" style="font-size:0.82rem;font-weight:600;color:var(--accent-primary);margin-bottom:0.65rem;">${m.index}</div>
            <h3 style="margin:0 0 0.45rem;font-size:1.02rem;font-weight:600;">${m.title}</h3>
            <p class="muted-text" style="font-size:0.88rem;margin:0;">${m.description}</p>
          </article>`
        )
        .join('');
    }

    if (window.SiteUI) {
      window.SiteUI.refreshIcons();
      window.SiteUI.observeReveals();
    }
  });
})();
