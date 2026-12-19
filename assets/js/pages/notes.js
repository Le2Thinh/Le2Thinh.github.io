/* Page script: notes.html */
(function () {
  const data = window.SITE_DATA;
  const toneTag = {
    indigo: 'tag-accent',
    cyan: 'tag-cyan',
    emerald: 'tag-emerald',
    amber: 'tag-amber'
  };

  let activeCategory = 'all';
  let searchQuery = '';

  function renderFilters() {
    const bar = document.getElementById('note-filters');
    if (!bar) return;
    bar.innerHTML = data.noteCategories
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
        renderNotes();
      });
    });
  }

  function renderNotes() {
    const list = document.getElementById('notes-list');
    if (!list) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = data.notes.filter((note) => {
      const matchesCat = activeCategory === 'all' || note.category === activeCategory;
      const matchesQuery =
        !q ||
        note.title.toLowerCase().includes(q) ||
        note.summary.toLowerCase().includes(q) ||
        note.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });

    if (!filtered.length) {
      list.innerHTML = `
        <div class="surface-card empty-state" style="grid-column:1 / -1;">
          <p style="margin:0;">Không tìm thấy ghi chú phù hợp với từ khóa "${searchQuery}".</p>
        </div>`;
      return;
    }

    list.innerHTML = filtered
      .map(
        (note) => `
        <article id="${note.id}" class="surface-card is-interactive p-card reveal is-visible" style="display:flex;flex-direction:column;">
          <div class="flex-between mb-3">
            <span class="tag ${toneTag[note.tone] || 'tag-accent'}">${note.categoryLabel}</span>
            <span class="font-mono muted-text" style="font-size:0.74rem;">${note.date} · ${note.readTime}</span>
          </div>
          <h2 style="margin:0 0 0.55rem;font-size:1.18rem;font-weight:700;line-height:1.35;">${note.title}</h2>
          <p class="secondary-text" style="font-size:0.9rem;margin:0 0 1rem;flex:1;">${note.summary}</p>
          <div class="flex-wrap-row" style="gap:0.35rem;margin-bottom:1.1rem;">
            ${note.tags.map((t) => `<span class="tag">#${t}</span>`).join('')}
          </div>
          <button type="button" class="btn btn-secondary btn-sm" style="align-self:flex-start;" data-open-note="${note.id}">
            Đọc Cornell Note
            <i data-lucide="book-open" style="width:14px;height:14px;"></i>
          </button>
        </article>`
      )
      .join('');

    list.querySelectorAll('[data-open-note]').forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.openNote));
    });

    if (window.SiteUI) window.SiteUI.refreshIcons();
  }

  function openModal(noteId) {
    const note = data.notes.find((n) => n.id === noteId);
    const modal = document.getElementById('note-modal');
    const body = document.getElementById('note-modal-body');
    if (!note || !modal || !body) return;

    body.innerHTML = `
      <div class="flex-between mb-3">
        <span class="tag ${toneTag[note.tone] || 'tag-accent'}">${note.categoryLabel}</span>
        <button type="button" class="icon-btn" id="close-note-modal" aria-label="Đóng ghi chú">
          <i data-lucide="x" style="width:16px;height:16px;"></i>
        </button>
      </div>
      <h2 style="margin:0 0 0.35rem;font-size:1.45rem;line-height:1.3;">${note.title}</h2>
      <div class="font-mono muted-text mb-4" style="font-size:0.78rem;">${note.date} · ${note.readTime}</div>

      <div style="display:flex;flex-direction:column;gap:0.9rem;margin-bottom:1.5rem;">
        ${note.content.map((p) => `<p class="secondary-text" style="margin:0;line-height:1.75;">${p}</p>`).join('')}
      </div>

      ${
        note.cueQuestions?.length
          ? `
          <div class="readout-box mb-4">
            <div class="readout-label mb-2">Cornell Cue Questions (Tự kiểm tra)</div>
            <ul style="margin:0;padding-left:1.2rem;color:var(--text-primary);font-size:0.9rem;display:flex;flex-direction:column;gap:0.4rem;">
              ${note.cueQuestions.map((q) => `<li>${q}</li>`).join('')}
            </ul>
          </div>`
          : ''
      }

      <div class="flex-between" style="flex-wrap:wrap;gap:0.75rem;">
        <div class="flex-wrap-row" style="gap:0.35rem;">
          ${note.tags.map((t) => `<span class="tag">#${t}</span>`).join('')}
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="close-note-modal-btn">Đóng</button>
      </div>
    `;

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    const close = () => {
      modal.classList.remove('is-open');
      document.body.style.overflow = '';
    };

    document.getElementById('close-note-modal')?.addEventListener('click', close);
    document.getElementById('close-note-modal-btn')?.addEventListener('click', close);
    if (window.SiteUI) window.SiteUI.refreshIcons();
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderFilters();
    renderNotes();

    const searchInput = document.getElementById('note-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderNotes();
      });
    }

    const modal = document.getElementById('note-modal');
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
      if (data.notes.some((n) => n.id === targetId)) {
        openModal(targetId);
      }
    }
  });
})();
