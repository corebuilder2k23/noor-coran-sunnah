/* ============================================================
   Noor — Application principale
   ============================================================ */
const NoorApp = (() => {
  const app = document.getElementById('app');
  const navLinks = document.querySelectorAll('.nav-link');
  let currentView = 'home';

  /* ---------- Vues ---------- */
  function renderHome() {
    app.innerHTML = `
      <section class="hero">
        <h1>☀ Noor</h1>
        <p>${I18N.t('tagline')}</p>
        <div class="arabic-quote">${I18N.t('quote')}</div>
        <div class="hero-actions">
          <button class="btn" data-go="quran">${I18N.t('startQuran')}</button>
          <button class="btn ghost" data-go="sunnah">${I18N.t('browseSunnah')}</button>
        </div>
      </section>
      <div class="feature-grid">
        <div class="feature-card"><div class="ico">📖</div><h3>${I18N.t('feat1_t')}</h3><p>${I18N.t('feat1_d')}</p></div>
        <div class="feature-card"><div class="ico">📜</div><h3>${I18N.t('feat2_t')}</h3><p>${I18N.t('feat2_d')}</p></div>
        <div class="feature-card"><div class="ico">🔎</div><h3>${I18N.t('feat3_t')}</h3><p>${I18N.t('feat3_d')}</p></div>
        <div class="feature-card"><div class="ico">π</div><h3>${I18N.t('feat4_t')}</h3><p>${I18N.t('feat4_d')}</p></div>
      </div>
    `;
    app.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => navigate(b.dataset.go)));
  }

  function renderAbout() {
    app.innerHTML = `
      <section class="prose">
        <h2>${I18N.t('aboutTitle')}</h2>
        <p><strong>Noor — Coran &amp; Sunnah</strong> est une application éducative et spirituelle
        conçue pour la communauté Pi Network. Elle permet de lire le Coran, d'écouter sa
        récitation, et de découvrir la Sunnah authentique, en arabe et en français.</p>
        <h3>✨ Fonctionnalités</h3>
        <ul>
          <li>Coran complet (114 sourates) en arabe, traduction française et audio.</li>
          <li>Hadiths authentiques (An-Nawawi, Riyad as-Salihin) classés par thème.</li>
          <li>Recherche instantanée dans le Coran.</li>
          <li>Connexion et dons via <code>Pi SDK</code>.</li>
          <li>Interface bilingue français / arabe (RTL) et mode sombre.</li>
        </ul>
        <h3>🛠 Hébergement &amp; soumission Pi</h3>
        <p>Cette application est un site web statique. Pour la publier sur le
        <strong>Pi App Platform</strong> : hébergez les fichiers sur un hôte HTTPS
        (GitHub Pages, Netlify, Vercel, votre serveur), puis soumettez l'URL dans la
        <em>Pi Developer Portal</em> (Develop &gt; My Apps &gt; Submit). Voir le
        <code>README.md</code> pour la procédure complète et l'intégration des paiements.</p>
        <p><em>Les textes coraniques proviennent de Al-Quran Cloud API. Les hadiths sont
        issus de collections authentiques (Bukhari, Muslim, At-Tirmidhi, etc.).</em></p>
      </section>
    `;
  }

  function navigate(view) {
    currentView = view;
    Quran.stopAudio();
    navLinks.forEach(l => l.classList.toggle('active', l.dataset.view === view));
    if (view === 'home') renderHome();
    else if (view === 'quran') Quran.renderList(app);
    else if (view === 'sunnah') Sunnah.render(app);
    else if (view === 'about') renderAbout();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- Toast ---------- */
  let toastEl;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; document.body.appendChild(toastEl); }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  /* ---------- Pi : connexion ---------- */
  const piLoginBtn = document.getElementById('piLogin');
  async function handleLogin() {
    piLoginBtn.disabled = true;
    try {
      const res = await NoorPi.authenticate();
      const username = res.user ? res.user.username : 'demo';
      piLoginBtn.textContent = '✓ ' + username;
      piLoginBtn.classList.add('connected');
      toast(res.fallback ? 'Mode démo (hors Pi Browser)' : 'Connecté en tant que ' + username);
    } catch (e) {
      toast('Connexion annulée');
    } finally {
      piLoginBtn.disabled = false;
    }
  }

  /* ---------- Pi : don ---------- */
  function openDonate() {
    const amount = prompt(I18N.t('donateMsg'), '1');
    if (amount === null) return;
    const val = parseFloat(amount);
    if (isNaN(val) || val <= 0) { toast('Montant invalide'); return; }
    NoorPi.createDonation(val, 'Don soutien Noor')
      .then(r => toast(r.fallback ? 'Merci ! (démo)' : 'Merci pour votre don de ' + val + ' π'))
      .catch(() => toast('Don annulé'));
  }

  /* ---------- Langue ---------- */
  const langToggle = document.getElementById('langToggle');
  function toggleLang() {
    I18N.set(I18N.get() === 'fr' ? 'ar' : 'fr');
    I18N.apply();
    langToggle.textContent = I18N.get() === 'fr' ? 'العربية' : 'Français';
    navigate(currentView); // re-render dans la nouvelle langue
  }

  /* ---------- Thème ---------- */
  const themeToggle = document.getElementById('themeToggle');
  function initTheme() {
    const saved = localStorage.getItem('noor-theme');
    if (saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
  }
  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    if (next === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('noor-theme', next);
    themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
  }

  /* ---------- Init ---------- */
  function init() {
    initTheme();
    I18N.apply();
    NoorPi.init();

    navLinks.forEach(l => l.addEventListener('click', () => navigate(l.dataset.view)));
    document.getElementById('brandBtn').addEventListener('click', () => navigate('home'));
    langToggle.addEventListener('click', toggleLang);
    themeToggle.addEventListener('click', toggleTheme);
    piLoginBtn.addEventListener('click', handleLogin);
    document.getElementById('donateBtn').addEventListener('click', openDonate);

    renderHome();
  }

  return { init, toast, navigate };
})();

document.addEventListener('DOMContentLoaded', NoorApp.init);
