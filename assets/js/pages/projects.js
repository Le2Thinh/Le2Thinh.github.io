/* Page script: projects.html */
(function () {
  const data = window.SITE_DATA;
  const toneTag = {
    indigo: 'tag-accent',
    cyan: 'tag-cyan',
    emerald: 'tag-emerald',
    amber: 'tag-amber'
  };

  let activeCategory = 'all';

  function renderFilters() {
    const bar = document.getElementById('project-filters');
    if (!bar) return;
    bar.innerHTML = data.projectCategories
      .map(
        (cat) => `
        <button type="button" class="filter-chip ${cat.id === activeCategory ? 'is-active' : ''}" data-category="${cat.id}">
          ${cat.label}
        </button>`
      )
      .join('');

    bar.querySelectorAll('.filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.category;
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const list = document.getElementById('projects-list');
    if (!list) return;

    const filtered =
      activeCategory === 'all'
        ? data.projects
        : data.projects.filter((p) => p.category === activeCategory);

    if (!filtered.length) {
      list.innerHTML = `
        <div class="surface-card empty-state">
          <p style="margin:0;">Chưa có dự án nào trong danh mục này. Bạn có thể thêm nhanh trong <code>assets/js/data/site-data.js</code>.</p>
        </div>`;
      return;
    }

    list.innerHTML = filtered
      .map(
        (p) => `
        <article id="${p.id}" class="surface-card is-interactive p-card-lg reveal is-visible">
          <div class="flex-between mb-3" style="flex-wrap:wrap;">
            <div class="flex-wrap-row" style="gap:0.5rem;">
              <span class="tag ${toneTag[p.tone] || 'tag-accent'}">${p.categoryLabel}</span>
              <span class="tag">${p.stack}</span>
            </div>
            <span class="font-mono muted-text" style="font-size:0.78rem;">${p.team} · ${p.status} (${p.year})</span>
          </div>

          <h2 style="margin:0 0 0.65rem;font-size:1.45rem;font-weight:700;">${p.title}</h2>
          <p class="secondary-text" style="margin:0 0 1.25rem;max-width:52rem;">${p.summary}</p>

          <div class="grid-3 mb-4">
            ${p.highlights
              .map(
                (h) => `
                <div class="readout-box">
                  <div class="readout-label">${h.label}</div>
                  <div style="font-weight:600;font-size:0.9rem;margin-top:0.25rem;">${h.value}</div>
                </div>`
              )
              .join('')}
          </div>

          <div class="flex-between" style="flex-wrap:wrap;gap:1rem;">
            <div class="flex-wrap-row" style="gap:0.4rem;">
              ${p.tags.map((t) => `<span class="tag">#${t}</span>`).join('')}
            </div>
            <div class="flex-wrap-row" style="gap:0.6rem;">
              <button type="button" class="btn btn-primary btn-sm" data-open-project="${p.id}">
                Chi tiết kỹ thuật
              </button>
              <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                <i data-lucide="github" style="width:14px;height:14px;"></i>
                GitHub
              </a>
            </div>
          </div>
        </article>`
      )
      .join('');

    list.querySelectorAll('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.openProject));
    });

    if (window.SiteUI) window.SiteUI.refreshIcons();
  }

  function openModal(projectId) {
    const project = data.projects.find((p) => p.id === projectId);
    const modal = document.getElementById('project-modal');
    const body = document.getElementById('project-modal-body');
    if (!project || !modal || !body) return;

    body.innerHTML = `
      <div class="flex-between mb-3">
        <span class="tag ${toneTag[project.tone] || 'tag-accent'}">${project.categoryLabel}</span>
        <button type="button" class="icon-btn" id="close-project-modal" aria-label="Đóng cửa sổ">
          <i data-lucide="x" style="width:16px;height:16px;"></i>
        </button>
      </div>
      <h2 style="margin:0 0 0.45rem;font-size:1.5rem;">${project.title}</h2>
      <div class="font-mono muted-text mb-4" style="font-size:0.8rem;">${project.stack} · ${project.team}</div>
      <p class="secondary-text" style="margin:0 0 1.25rem;">${project.summary}</p>
      <h3 style="font-size:0.95rem;font-family:var(--font-mono);color:var(--accent-primary);margin:0 0 0.65rem;">Điểm nhấn triển khai</h3>
      <ul style="margin:0 0 1.5rem;padding-left:1.2rem;color:var(--text-secondary);display:flex;flex-direction:column;gap:0.55rem;">
        ${project.details.map((d) => `<li>${d}</li>`).join('')}
      </ul>
      <div class="flex-wrap-row">
        <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          <i data-lucide="github" style="width:14px;height:14px;"></i>
          Xem trên GitHub
        </a>
        <button type="button" class="btn btn-secondary btn-sm" id="close-project-modal-btn">Đóng</button>
      </div>
    `;

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    const close = () => {
      modal.classList.remove('is-open');
      document.body.style.overflow = '';
    };

    document.getElementById('close-project-modal')?.addEventListener('click', close);
    document.getElementById('close-project-modal-btn')?.addEventListener('click', close);
    if (window.SiteUI) window.SiteUI.refreshIcons();
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderFilters();
    renderProjects();

    const modal = document.getElementById('project-modal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.remove('is-open');
          document.body.style.overflow = '';
        }
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal?.classList.contains('is-open')) {
        modal.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    });

    if (window.location.hash) {
      const targetId = window.location.hash.slice(1);
      if (data.projects.some((p) => p.id === targetId)) {
        openModal(targetId);
      }
    }
  });
})();
