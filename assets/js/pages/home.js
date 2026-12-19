/* Page script: index.html */
(function () {
  const data = window.SITE_DATA;
  const toneTag = {
    indigo: 'tag-accent',
    cyan: 'tag-cyan',
    emerald: 'tag-emerald',
    amber: 'tag-amber'
  };

  function renderPillars() {
    const el = document.getElementById('home-pillars');
    if (!el) return;
    el.innerHTML = data.pillars
      .map(
        (p, idx) => `
        <article class="surface-card is-interactive p-card reveal reveal-d${idx + 1}">
          <div class="icon-box icon-box-${p.tone} mb-4">
            <i data-lucide="${p.icon}" style="width:20px;height:20px;"></i>
          </div>
          <h3 style="margin:0 0 0.55rem;font-size:1.1rem;font-weight:600;">${p.title}</h3>
          <p class="secondary-text" style="font-size:0.9rem;margin:0 0 1rem;">${p.description}</p>
          <div class="flex-wrap-row" style="gap:0.4rem;">
            ${p.tags.map((t) => `<span class="tag">${t}</span>`).join('')}
          </div>
        </article>`
      )
      .join('');
  }

  function renderFeaturedProjects() {
    const el = document.getElementById('home-featured-projects');
    if (!el) return;
    const featured = data.projects.filter((p) => p.featured).slice(0, 2);
    el.innerHTML = featured
      .map(
        (p, idx) => `
        <article class="surface-card is-interactive p-card reveal reveal-d${idx + 1}" style="display:flex;flex-direction:column;">
          <div class="flex-between mb-3" style="flex-wrap:wrap;">
            <span class="tag ${toneTag[p.tone] || 'tag-accent'}">${p.categoryLabel}</span>
            <span class="font-mono muted-text" style="font-size:0.74rem;">${p.status} · ${p.year}</span>
          </div>
          <h3 style="margin:0 0 0.5rem;font-size:1.18rem;font-weight:700;">${p.title}</h3>
          <p class="secondary-text" style="font-size:0.9rem;margin:0 0 1rem;flex:1;">${p.summary}</p>
          <div class="flex-wrap-row" style="gap:0.35rem;margin-bottom:1.1rem;">
            ${p.tags.slice(0, 4).map((t) => `<span class="tag">#${t}</span>`).join('')}
          </div>
          <a href="projects.html#${p.id}" class="btn btn-secondary btn-sm" style="align-self:flex-start;">
            Xem chi tiết
            <i data-lucide="arrow-right" style="width:14px;height:14px;"></i>
          </a>
        </article>`
      )
      .join('');
  }

  function renderRecentNotes() {
    const el = document.getElementById('home-recent-notes');
    if (!el) return;
    el.innerHTML = data.notes
      .slice(0, 3)
      .map(
        (n, idx) => `
        <article class="surface-card is-interactive p-card reveal reveal-d${idx + 1}" style="display:flex;flex-direction:column;">
          <div class="flex-between mb-2">
            <span class="tag ${toneTag[n.tone] || 'tag-accent'}">${n.categoryLabel}</span>
            <span class="font-mono muted-text" style="font-size:0.72rem;">${n.readTime}</span>
          </div>
          <h3 style="margin:0.35rem 0 0.5rem;font-size:1.02rem;font-weight:600;line-height:1.4;">${n.title}</h3>
          <p class="muted-text" style="font-size:0.86rem;margin:0 0 1rem;flex:1;">${n.summary}</p>
          <a href="notes.html#${n.id}" class="font-mono" style="font-size:0.78rem;color:var(--accent-primary);text-decoration:none;display:inline-flex;align-items:center;gap:0.3rem;">
            Đọc ghi chú <i data-lucide="arrow-right" style="width:13px;height:13px;"></i>
          </a>
        </article>`
      )
      .join('');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const intro = document.getElementById('home-hero-intro');
    if (intro) intro.innerHTML = data.profile.heroIntro;

    const specsEl = document.getElementById('home-quick-specs');
    if (specsEl) {
      specsEl.innerHTML = data.profile.quickSpecs
        .map(
          (s) => `
          <div class="readout-box" style="display:flex;align-items:center;gap:0.75rem;">
            <div class="icon-box icon-box-${s.tone}" style="width:2.2rem;height:2.2rem;">
              <i data-lucide="${s.icon}" style="width:16px;height:16px;"></i>
            </div>
            <div>
              <div style="font-weight:600;font-size:0.88rem;line-height:1.2;">${s.label}</div>
              <div class="muted-text" style="font-size:0.74rem;margin-top:0.15rem;">${s.sub}</div>
            </div>
          </div>`
        )
        .join('');
    }

    renderPillars();
    renderFeaturedProjects();
    renderRecentNotes();

    if (window.SiteUI) {
      window.SiteUI.refreshIcons();
      window.SiteUI.observeReveals();
    }
  });
})();
