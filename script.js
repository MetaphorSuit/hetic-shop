(async () => {
  const grid = document.getElementById('bacs-grid');
  const loader = document.getElementById('loader');
  const errorBox = document.getElementById('error');
  const lastUpdateEl = document.getElementById('last-update');

  function showError(msg) {
    loader.classList.add('hidden');
    errorBox.textContent = msg;
    errorBox.classList.remove('hidden');
  }

  function timeSince(dateStr) {
    const now = new Date();
    const then = new Date(dateStr);
    const diff = Math.floor((now - then) / 1000);
    if (diff < 10) return 'à l\'instant';
    if (diff < 60) return `il y a ${diff}s`;
    const m = Math.floor(diff / 60);
    if (m < 60) return `il y a ${m} min`;
    const h = Math.floor(m / 60);
    return `il y a ${h}h`;
  }

  function fillClass(pct) {
    if (pct === '' || pct == null || isNaN(Number(pct))) return 'low';
    const n = Number(pct);
    if (n < 40) return 'low';
    if (n < 75) return 'medium';
    return 'high';
  }

  function formatNum(val, unit = '') {
    if (val === '' || val == null || val === undefined) return '—';
    return `${val}${unit}`;
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = String(str ?? '');
    return div.innerHTML;
  }

  try {
    // 1. Lire l'URL depuis env.json (fichier non-caché, compatible GitHub Pages)
    const envRes = await fetch('env.json');
    if (!envRes.ok) throw new Error('Impossible de lire env.json');
    const envData = await envRes.json();
    const apiUrl = envData.API_URL;
    if (!apiUrl) throw new Error('API_URL vide dans env.json');

    // 2. Charger l'API des bacs
    const res = await fetch(apiUrl);
    if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`);
    const bacs = await res.json();

    loader.classList.add('hidden');
    errorBox.classList.add('hidden');

    if (!Array.isArray(bacs) || bacs.length === 0) {
      grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#95a5a6">Aucun bac connecté.</p>';
      return;
    }

    // 3. Afficher les bacs
    grid.innerHTML = bacs.map(b => {
      const fruit = b.fruit && String(b.fruit).trim();
      const isEmpty = !fruit;
      const hasFill = b.remplissage_pct !== '' && b.remplissage_pct != null && !isNaN(Number(b.remplissage_pct));
      const fillPct = hasFill ? Number(b.remplissage_pct) : 0;
      const fillBarCls = fillClass(fillPct);
      const isPlein = b.bac_plein === true;
      const statusCls = isPlein ? 'plein' : 'dispo';
      const statusText = isPlein ? 'Plein' : 'Disponible';
      const hasPrice = b.prix !== '' && b.prix != null && !isNaN(Number(b.prix));

      return `
        <article class="bac-card" data-bac="${b.bac}">
          <div class="bac-header">
            <div>
              <h2>Bac #${b.bac}</h2>
              <div class="position">${escapeHtml(b.position)}</div>
            </div>
            <div class="bac-status ${statusCls}">${statusText}</div>
          </div>

          <div class="bac-fruit">
            <div class="fruit-name ${isEmpty ? 'empty' : ''}">${isEmpty ? 'Vide' : escapeHtml(fruit)}</div>
            <div class="price-row">
              <div><span class="price-label">Prix :</span> ${hasPrice ? `<span class="price-value">${Number(b.prix).toFixed(2)} €</span>` : '<span style="color:#95a5a6">—</span>'}</div>
              ${b.vendu_au ? `<div><span class="price-label">Vente :</span> ${escapeHtml(b.vendu_au)}</div>` : ''}
              ${b.origine ? `<div><span class="price-label">Origine :</span> ${escapeHtml(b.origine)}</div>` : ''}
            </div>
            ${b.mention ? `<div style="margin-top:0.4rem;font-size:0.82rem;color:#e67e22;font-weight:600">${escapeHtml(b.mention)}</div>` : ''}
          </div>

          <div class="bac-metrics">
            <div class="metric">
              <div class="metric-label">Poids</div>
              <div class="metric-value">${formatNum(b.poids_g, 'g')}</div>
            </div>
            <div class="metric">
              <div class="metric-label">Poids direct</div>
              <div class="metric-value">${formatNum(b.poids_direct_g, 'g')}</div>
            </div>
            <div class="metric">
              <div class="metric-label">Fruits (estimé)</div>
              <div class="metric-value">${formatNum(b.fruits_environ)}</div>
            </div>
            <div class="metric">
              <div class="metric-label">Fruits (caméra)</div>
              <div class="metric-value">${formatNum(b.fruits_comptes)}</div>
            </div>
          </div>

          <div class="bac-fill">
            <div class="fill-label">Remplissage : ${hasFill ? fillPct + '%' : 'N/A'}</div>
            <div class="fill-bar-bg">
              <div class="fill-bar ${fillBarCls}" style="width:${hasFill ? fillPct : 0}%"></div>
            </div>
          </div>

          <div class="bac-sensors">
            <div class="sensor">
              <div class="sensor-dot ${b.ecran_allume ? 'on' : 'off'}"></div>
              <div class="sensor-label">Écran</div>
            </div>
            <div class="sensor">
              <div class="sensor-dot ${b.balance_allumee ? 'on' : 'off'}"></div>
              <div class="sensor-label">Balance</div>
            </div>
            <div class="sensor">
              <div class="sensor-dot ${b.camera_allumee ? 'on' : 'off'}"></div>
              <div class="sensor-label">Caméra</div>
            </div>
          </div>

          <div class="bac-footer">
            ${b.mise_a_jour ? timeSince(b.mise_a_jour) : ''}
          </div>
        </article>
      `;
    }).join('');

    const latest = bacs
      .filter(b => b.mise_a_jour)
      .sort((a, b) => new Date(b.mise_a_jour) - new Date(a.mise_a_jour))[0];
    if (latest) lastUpdateEl.textContent = timeSince(latest.mise_a_jour);

  } catch (err) {
    console.error(err);
    showError(err.message || 'Erreur lors du chargement des données.');
  }
})();
