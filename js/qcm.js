/* MonTirSportif – QCM : calcul du score, sans jamais montrer les bonnes réponses.
   Le formulaire porte data-k : une valeur par question (dans l'ordre des <fieldset class="qq">),
   masque des bonnes cases brouillé par la clé K (voir outils/qcm_fftir.py).
   Une question est juste quand on a coché toutes les bonnes cases, et seulement elles.
   data-seuil : nombre de bonnes réponses de sécurité nécessaires pour réussir.
   Statistiques anonymes : au premier calcul du score de la visite, un événement Google Analytics par question
   (qcm_fftir_q04_faux, …_juste, …_vide) et un pour le résultat (qcm_fftir_reussi / qcm_fftir_echec).
   Aucune donnée sur la personne : seulement quelles questions sont justes ou fausses. */
(function () {
  var f = document.getElementById('qcm');
  if (!f) return;
  f.classList.add('js');
  var K = 0x5A3C;
  var cles = (f.getAttribute('data-k') || '').split('.');
  var res = document.getElementById('qcm-resultat');
  var nom = f.getAttribute('data-qcm') || 'fftir', envoye = false;
  function ev(n) { try { if (window.gtag) window.gtag('event', n, { qcm: nom }); } catch (e) {} }

  function score() {
    var sc = { s: [0, 0], t: [0, 0] }, vides = 0, stats = [];
    f.querySelectorAll('fieldset.qq').forEach(function (fs, i) {
      var part = fs.closest('[data-partie]').getAttribute('data-partie');
      var attendu = parseInt(cles[i], 16) ^ ((K * (i + 1)) & 0xFFFF), coche = 0;
      fs.querySelectorAll('input[type=checkbox]').forEach(function (c, j) { if (c.checked) coche |= 1 << j; });
      sc[part][1]++;
      if (coche === attendu) sc[part][0]++;
      if (!coche) vides++;
      stats.push('qcm_' + nom + '_q' + (i < 9 ? '0' : '') + (i + 1) + '_' + (!coche ? 'vide' : coche === attendu ? 'juste' : 'faux'));
    });
    var seuil = +f.getAttribute('data-seuil') || 13, ok = sc.s[0] >= seuil;
    if (!envoye) { envoye = true; stats.forEach(ev); ev('qcm_' + nom + (ok ? '_reussi' : '_echec')); }
    res.hidden = false;
    res.className = 'qcm-res ' + (ok ? 'ok' : 'ko');
    res.innerHTML =
      '<p class="qcm-score"><b>Sécurité : ' + sc.s[0] + ' / ' + sc.s[1] + '</b> · Technique : ' + sc.t[0] + ' / ' + sc.t[1] + '</p>' +
      '<p>' + (ok
        ? '✓ Réussi : il faut au moins ' + seuil + ' bonnes réponses de sécurité sur ' + sc.s[1] + '.'
        : '✗ Pas encore : il faut au moins ' + seuil + ' bonnes réponses de sécurité sur ' + sc.s[1] + '.') + '</p>' +
      '<p>Les bonnes réponses sont dans le <a href="https://www.fftir.org/manuel-tir-sportif/">Manuel de tir sportif de la FFTir<span aria-hidden="true"> ↗</span><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap"> (site externe)</span></a> : ' + (ok && sc.s[0] + sc.t[0] < sc.s[1] + sc.t[1] ? 'cherchez-y celles qui vous manquent encore' : ok ? 'relisez-le de temps en temps pour garder les bons réflexes' : 'lisez-le, cherchez-y les réponses, puis modifiez les vôtres et recalculez votre score') + '.</p>' +
      '<p><a href="index.html#securite">Réviser : la page du manuel pour chaque question</a></p>' +
      (vides ? '<p>' + vides + ' question' + (vides > 1 ? 's' : '') + ' sans réponse.</p>' : '');
    res.setAttribute('tabindex', '-1');
    res.focus();
  }

  f.addEventListener('submit', function (e) { e.preventDefault(); score(); });
  f.addEventListener('reset', function () {
    setTimeout(function () { res.hidden = true; var q1 = f.querySelector('input'); if (q1) q1.focus(); }, 0);
  });
})();
