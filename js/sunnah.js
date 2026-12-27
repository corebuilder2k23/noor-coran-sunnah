/* ============================================================
   Noor — Module Sunnah
   ============================================================ */
const Sunnah = (() => {
  let activeCat = 'all';

  function render(container) {
    const cats = [{ id: 'all', fr: I18N.t('categories'), ar: '', icon: '📜' }, ...HADITH_CATEGORIES];
    container.innerHTML = `
      <div class="section-head"><h2>${I18N.t('sunnahTitle')}</h2></div>
      <div class="cat-grid" id="catGrid">
        ${cats.map(c => `
          <div class="cat-card ${c.id === activeCat ? 'active' : ''}" data-cat="${c.id}">
            <div class="ico">${c.icon}</div>
            <h4>${c.id === 'all' ? I18N.t('categories') : c.fr}</h4>
          </div>`).join('')}
      </div>
      <div id="hadithList"><div class="loading"><div class="spinner"></div>${I18N.t('loading')}</div></div>
    `;

    container.querySelectorAll('.cat-card').forEach(card => {
      card.addEventListener('click', () => {
        activeCat = card.dataset.cat;
        container.querySelectorAll('.cat-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        renderList(container);
      });
    });

    renderList(container);
  }

  function renderList(container) {
    const list = container.querySelector('#hadithList');
    const items = activeCat === 'all'
      ? HADITHS
      : HADITHS.filter(h => h.cat === activeCat);

    if (!items.length) { list.innerHTML = `<div class="empty">${I18N.t('noResult')}</div>`; return; }

    list.innerHTML = items.map(h => `
      <div class="hadith-card">
        <div class="ar">${h.ar}</div>
        <div class="fr">${h.fr}</div>
        <div class="src">📚 ${h.src}</div>
      </div>`).join('');
  }

  return { render };
})();
