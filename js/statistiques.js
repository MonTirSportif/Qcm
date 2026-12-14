/* MonTirSportif – statistiques anonymes du QCM de sécurité (page interne statistiques.html).
   Données : https://prep.montirsportif.com/data/qcm.json, refait chaque nuit à partir de Google Analytics
   (événements qcm_fftir_qNN_juste / _faux / _vide envoyés par js/qcm.js). */
(function () {
  var URL = 'https://prep.montirsportif.com/data/qcm.json';
  var Q = window.QCM_Q || [], data = null, jours = '30';
  var resume = document.getElementById('st-resume'), liste = document.getElementById('st-liste');
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pl(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }
  function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
  function afficher() {
    var per = data && data.periodes && data.periodes[jours] && data.periodes[jours].fftir;
    if (!per) { resume.textContent = 'Pas encore de données pour cette période.'; liste.innerHTML = ''; return; }
    var essais = per.reussi + per.echec;
    resume.textContent = essais + ' essai' + (essais > 1 ? 's' : '') + ' · ' + pct(per.reussi, essais) + ' % réussis · mise à jour du ' + new Date(data.maj).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) + '.';
    var lignes = Q.map(function (q) {
      var c = per.questions[String(q.n)] || { juste: 0, faux: 0, vide: 0 }, tot = c.juste + c.faux + c.vide;
      return { q: q, c: c, tot: tot, rate: tot ? (c.faux + c.vide) / tot : 0 };
    }).sort(function (a, b) { return b.rate - a.rate || a.q.n - b.q.n; });
    liste.innerHTML = lignes.map(function (l) {
      var r = Math.round(100 * l.rate);
      return '<li><p class="st-q"><svg class="pq" aria-hidden="true" focusable="false"><use href="img/pictos-qcm.svg#p-' + l.q.i + '"/></svg>' + l.q.n + '. ' + esc(l.q.q) + '</p>' +
        '<div class="st-bar" role="img" aria-label="' + r + ' % ratées"><i style="width:' + r + '%"></i></div>' +
        '<p class="st-n"><b>' + r + ' % ratées</b> · ' + pl(l.c.faux, 'fausse') + ', ' + l.c.vide + ' sans réponse, ' + pl(l.c.juste, 'juste') + ' · ' +
        (l.q.s === 's' ? 'sécurité' : 'technique') + ' · manuel page ' + l.q.p + '</p></li>';
    }).join('');
  }
  document.querySelectorAll('.st-per button').forEach(function (b) {
    b.addEventListener('click', function () {
      jours = b.getAttribute('data-j');
      document.querySelectorAll('.st-per button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      afficher();
    });
  });
  fetch(URL, { cache: 'no-cache' }).then(function (r) { return r.json(); })
    .then(function (d) { data = d; afficher(); })
    .catch(function () { resume.textContent = 'Les statistiques ne sont pas disponibles pour le moment.'; });
})();
