/* MonTirSportif – QCM : correction et score.
   Chaque question est un <fieldset class="qq"> ; les bonnes cases portent l'attribut data-ok.
   Une question est juste quand on a coché toutes les bonnes cases, et seulement elles.
   Le formulaire porte data-seuil="13" : nombre de bonnes réponses de sécurité nécessaires. */
(function () {
  var f = document.getElementById('qcm');
  if (!f) return;
  f.classList.add('js');
  var res = document.getElementById('qcm-resultat');

  function juste(fs) {
    var ok = true, une = false;
    fs.querySelectorAll('input[type=checkbox]').forEach(function (c) {
      if (c.checked) une = true;
      if (c.checked !== c.hasAttribute('data-ok')) ok = false;
    });
    return { ok: ok, une: une };
  }

  function corriger() {
    var score = { s: [0, 0], t: [0, 0] }, vides = 0;
    f.querySelectorAll('fieldset.qq').forEach(function (fs) {
      var r = juste(fs), part = fs.closest('[data-partie]').getAttribute('data-partie');
      var v = fs.querySelector('.qv');
      score[part][1]++;
      if (r.ok) score[part][0]++;
      if (!r.une) vides++;
      fs.classList.remove('bon', 'faux');
      fs.classList.add(r.ok ? 'bon' : 'faux');
      v.textContent = r.ok ? '✓ Juste' : (r.une ? '✗ À revoir' : '✗ Pas de réponse');
      fs.querySelectorAll('li').forEach(function (li) {
        var c = li.querySelector('input');
        li.classList.toggle('attendu', c.hasAttribute('data-ok'));
        li.classList.toggle('erreur', c.checked && !c.hasAttribute('data-ok'));
      });
      var d = fs.querySelector('details.qx'); if (d && !r.ok) d.open = true;
    });
    var seuil = +f.getAttribute('data-seuil') || 13;
    var reussi = score.s[0] >= seuil;
    res.hidden = false;
    res.className = 'qcm-res ' + (reussi ? 'ok' : 'ko');
    res.innerHTML =
      '<p class="qcm-score"><b>Sécurité : ' + score.s[0] + ' / ' + score.s[1] + '</b> · Technique : ' + score.t[0] + ' / ' + score.t[1] + '</p>' +
      '<p>' + (reussi
        ? '✓ Réussi : il faut au moins ' + seuil + ' bonnes réponses de sécurité sur ' + score.s[1] + '.'
        : '✗ Pas encore : il faut au moins ' + seuil + ' bonnes réponses de sécurité sur ' + score.s[1] + '. Relisez les corrections ouvertes ci-dessus, puis recommencez.') + '</p>' +
      (vides ? '<p>' + vides + ' question' + (vides > 1 ? 's' : '') + ' sans réponse.</p>' : '');
    res.setAttribute('tabindex', '-1');
    res.focus();
  }

  f.addEventListener('submit', function (e) { e.preventDefault(); corriger(); });
  f.addEventListener('reset', function () {
    setTimeout(function () {
      f.querySelectorAll('fieldset.qq').forEach(function (fs) {
        fs.classList.remove('bon', 'faux');
        fs.querySelector('.qv').textContent = '';
        fs.querySelectorAll('li').forEach(function (li) { li.classList.remove('attendu', 'erreur'); });
        var d = fs.querySelector('details.qx'); if (d) d.open = false;
      });
      res.hidden = true;
      var q1 = f.querySelector('input'); if (q1) q1.focus();
    }, 0);
  });
})();
