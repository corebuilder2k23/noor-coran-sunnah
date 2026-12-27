/* ============================================================
   Noor — Module Coran
   Source API : Al-Quran Cloud (https://alquran.cloud/api) — gratuite, CORS OK
   Éditions : quran-uthmani (arabe), fr.hamidullah (FR), ar.alafasy (audio)
   ============================================================ */
const Quran = (() => {
  const BASE = 'https://api.alquran.cloud/v1';
  let currentAudio = null;

  function stopAudio() {
    if (currentAudio) { currentAudio.pause(); currentAudio = null; }
    document.querySelectorAll('.ayah.playing').forEach(el => el.classList.remove('playing'));
  }

  async function api(path) {
    const res = await fetch(BASE + path);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    return data.data;
  }

  async function getSurahs() {
    return api('/surah?fields=number,englishName,englishNameTranslation,name,revelationType,numberOfAyahs');
  }

  async function getSurah(id) {
    return api(`/surah/${id}/editions/quran-uthmani,fr.hamidullah,ar.alafasy`);
  }

  async function search(q) {
    const data = await api(`/search/${encodeURIComponent(q)}/all/fr.hamidullah`);
    return data.matches || [];
  }

  /* ---------- Rendu ---------- */
  function renderList(container) {
    container.innerHTML = `
      <div class="section-head">
        <h2>${I18N.t('quranTitle')}</h2>
        <div class="search-box">
          <span>🔎</span>
          <input id="quranSearch" type="search" placeholder="${I18N.t('searchPlaceholder')}" />
        </div>
      </div>
      <div id="surahList" class="surah-grid"><div class="loading"><div class="spinner"></div>${I18N.t('loading')}</div></div>
    `;

    const input = container.querySelector('#quranSearch');
    let debounce;
    input.addEventListener('input', () => {
      clearTimeout(debounce);
      debounce = setTimeout(() => doSearch(container, input.value.trim()), 400);
    });

    loadAndRenderSurahs(container);
  }

  async function loadAndRenderSurahs(container) {
    const list = container.querySelector('#surahList');
    try {
      const surahs = await getSurahs();
      list.innerHTML = surahs.map(s => `
        <div class="surah-card" data-id="${s.number}">
          <div class="surah-num">${s.number}</div>
          <div class="surah-meta">
            <div class="name">${s.englishName}</div>
            <div class="sub">${s.englishNameTranslation} · ${s.numberOfAyahs} ${I18N.t('verses')}</div>
            <div class="ar">${s.name}</div>
          </div>
        </div>`).join('');
      list.querySelectorAll('.surah-card').forEach(card => {
        card.addEventListener('click', () => renderSurah(container, card.dataset.id));
      });
    } catch (e) {
      list.innerHTML = `<div class="empty">⚠️ Impossible de charger le Coran. Vérifiez votre connexion.</div>`;
    }
  }

  async function doSearch(container, q) {
    const list = container.querySelector('#surahList');
    if (!q) { loadAndRenderSurahs(container); return; }
    list.innerHTML = `<div class="loading"><div class="spinner"></div>${I18N.t('loading')}</div>`;
    try {
      const matches = await search(q);
      if (!matches.length) { list.innerHTML = `<div class="empty">${I18N.t('noResult')}</div>`; return; }
      list.innerHTML = `<div class="section-head"><h2>${I18N.t('searchResults')} (${matches.length})</h2></div>` +
        matches.map(m => `
          <div class="ayah">
            <div class="ar">${m.text} <span class="num-badge">${m.numberInSurah}</span></div>
            <div class="fr">📖 Sourate ${m.surah.number} — ${m.surah.englishName} (${m.numberInSurah})</div>
          </div>`).join('');
    } catch (e) {
      list.innerHTML = `<div class="empty">⚠️ Erreur de recherche.</div>`;
    }
  }

  async function renderSurah(container, id) {
    stopAudio();
    container.innerHTML = `<div class="loading"><div class="spinner"></div>${I18N.t('loading')}</div>`;
    try {
      const surah = await getSurah(id);
      const ar = surah[0];      // quran-uthmani
      const fr = surah[1];      // fr.hamidullah
      const audio = surah[2];   // ar.alafasy

      container.innerHTML = `
        <div class="reader-bar">
          <button class="mini-btn" id="backBtn">← ${I18N.t('back')}</button>
          <div class="title">${ar.englishName}<span class="ar">${ar.name}</span></div>
          <div class="spacer"></div>
          <div class="sub" style="color:var(--text-soft);font-size:13px">
            ${ar.numberOfAyahs} ${I18N.t('verses')} · ${ar.revelationType === 'Meccan' ? I18N.t('mecque') : I18N.t('medine')}
          </div>
        </div>
        <div id="ayahs"></div>
      `;
      container.querySelector('#backBtn').addEventListener('click', () => renderList(container));

      const ayahs = container.querySelector('#ayahs');
      ayahs.innerHTML = ar.ayahs.map((a, i) => `
        <div class="ayah" data-i="${i}">
          <div class="ar">${a.text} <span class="num-badge">${a.numberInSurah}</span></div>
          <div class="fr">${fr.ayahs[i].text}</div>
          <div class="ayah-actions">
            <button class="mini-btn play-btn" data-audio="${audio.ayahs[i].audio}">▶️ Écouter</button>
          </div>
        </div>`).join('');

      ayahs.querySelectorAll('.play-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const url = btn.dataset.audio;
          if (currentAudio && !currentAudio.paused && currentAudio.src === url) {
            stopAudio(); return;
          }
          stopAudio();
          const card = btn.closest('.ayah');
          card.classList.add('playing');
          currentAudio = new Audio(url);
          currentAudio.play().catch(() => NoorApp.toast('Audio indisponible'));
          currentAudio.onended = () => card.classList.remove('playing');
        });
      });
    } catch (e) {
      container.innerHTML = `<div class="empty">⚠️ Impossible de charger cette sourate.</div>`;
    }
  }

  return { renderList, renderSurah, stopAudio };
})();
