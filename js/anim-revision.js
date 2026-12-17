/* MonTirSportif – QCM : « Revoir en animation » dans la révision de l'accueil.
   Une courte animation dessinée (SVG) par question, lue avec la synthèse vocale du navigateur
   (rien n'est envoyé ; sans voix disponible, les sous-titres défilent seuls).
   Les scènes de chaque question sont dans ANIMS ; le bouton porte data-anim="q1". */
(function () {
  var btns = document.querySelectorAll('.rv-anim');
  if (!btns.length) return;

  /* ---------- dessins communs ---------- */
  var PIST = function (id, vide) {   /* pistolet semi-automatique vu de profil, canon vers la droite (≈ 200 × 130) */
    return '<g class="an-pist"' + (id ? ' id="' + id + '"' : '') + '>' +
      '<g class="an-cul"><rect x="0" y="0" width="196" height="32" rx="5" class="f-metal"/>' +
      '<path d="M120 6h60M120 12h60" class="s-clair"/></g>' +
      '<path d="M18 32H176V48H104C100 48 98 50 98 54V56H70L64 128H22L32 48C28 44 22 40 18 32Z" class="f-metal2"/>' +
      '<path d="M70 50C68 80 110 80 112 50" class="s-trait" stroke-width="6"/>' +
      '<path d="M86 52C90 60 88 66 82 70" class="s-trait" stroke-width="5"/>' +
      (vide ? '' : '<g class="an-chg"><path d="M36 62H62L58 126H31Z" class="f-chg"/><rect x="27" y="122" width="36" height="9" rx="3" class="f-metal"/></g>') +
      '</g>';
  };
  var CART = function (x, y, cls) {
    return '<g class="an-cart ' + (cls || '') + '" transform="translate(' + x + ' ' + y + ')"><rect x="0" y="0" width="10" height="26" rx="2" class="f-laiton"/><path d="M0 8Q5 -6 10 8Z" class="f-plomb"/></g>';
  };
  var CHECK = '<path d="M-14 0l10 10l18 -22" class="s-vert" stroke-width="7"/>';
  var CROIX = '<path d="M-16 -16l32 32M16 -16l-32 32" class="s-rouge" stroke-width="7"/>';
  var LIB = function (x, y, t, cls) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" class="an-txt ' + (cls || '') + '">' + t + '</text>'; };

  var ANIMS = {
    q1: {
      titre: 'Question 1 : transporter son arme jusqu’au stand',
      scenes: [
        { t: 'Question 1. Pour aller de chez vous au stand, comment transportez-vous votre arme ? Révisons-le en quatre images.',
          svg: '<line x1="20" y1="290" x2="620" y2="290" class="s-gris" stroke-width="4"/>' +
            '<path d="M40 290V200L100 150L160 200V290Z" class="f-carte s-trait" stroke-width="5"/><rect x="85" y="240" width="30" height="50" class="f-acc"/>' +
            LIB(100, 325, 'Chez vous') +
            '<line x1="560" y1="290" x2="560" y2="200" class="s-trait" stroke-width="6"/><circle cx="560" cy="175" r="38" class="f-carte s-trait" stroke-width="5"/><circle cx="560" cy="175" r="24" class="s-acc" stroke-width="5" fill="none"/><circle cx="560" cy="175" r="9" class="f-acc"/>' +
            LIB(560, 325, 'Le stand') +
            '<path d="M200 300h330" class="s-gris" stroke-width="3" stroke-dasharray="14 12"/>' +
            '<g class="an-voiture"><path d="M190 278v-26l22 -6l18 -22h62l26 26h20v28Z" class="f-acc"/><path d="M236 230h20v18h-34ZM262 230h26l18 18h-44Z" class="f-carte"/><circle cx="218" cy="280" r="13" class="f-trait"/><circle cx="310" cy="280" r="13" class="f-trait"/></g>' },
        { t: 'D’abord, l’arme est vide de toute munition : le chargeur est retiré, et il n’y a aucune cartouche dans la chambre.',
          svg: '<g transform="translate(200 90) scale(1.25)">' + PIST() + '</g>' +
            '<g class="an-sort"><g transform="translate(430 250) scale(1.8)">' + CART(0, 0) + CART(16, 4) + CART(32, 0) + '</g></g>' +
            '<g class="an-ok" transform="translate(520 110)"><circle r="34" class="f-carte s-vert" stroke-width="5"/>' + CHECK + '</g>' + LIB(520, 175, 'Vide', 'an-ok') },
        { t: 'Ensuite, on empêche de s’en servir tout de suite : l’arme est démontée, une pièce de sécurité retirée, ou bien elle est munie d’un verrou de pontet.',
          svg: '<g class="an-demont" transform="translate(170 90) scale(1.25)">' + PIST(null, true) + '</g>' +
            '<g class="an-verrou" transform="translate(170 90) scale(1.25)"><circle cx="91" cy="60" r="17" class="f-acc s-trait" stroke-width="3"/><circle cx="91" cy="60" r="5" class="f-carte"/><path d="M80 46v-12a11 11 0 0 1 22 0v12" class="s-trait" stroke-width="5" fill="none"/></g>' +
            LIB(150, 310, 'Démontée', 'an-l1') + LIB(300, 310, 'ou', 'an-l2') + LIB(470, 310, 'Verrou de pontet', 'an-l3') },
        { t: 'Elle voyage rangée dans une mallette ou une housse, fermée.',
          svg: '<g class="an-range" transform="translate(220 70)">' + PIST(null, true) + '</g>' +
            '<rect x="150" y="170" width="340" height="120" rx="14" class="f-acc s-trait" stroke-width="5"/>' +
            '<g class="an-couv"><rect x="150" y="140" width="340" height="36" rx="12" class="f-acc2 s-trait" stroke-width="5"/><path d="M290 140v-18h60v18" class="s-trait" stroke-width="7" fill="none"/></g>' +
            '<rect x="306" y="186" width="28" height="22" rx="4" class="f-carte s-trait" stroke-width="3"/>' + LIB(320, 330, 'Mallette ou housse') },
        { t: 'Jamais chargée, jamais portée sur vous, et jamais dans un étui de ceinture.',
          svg: '<g transform="translate(120 160)"><circle r="70" class="f-carte s-trait" stroke-width="4"/><g transform="scale(1.8) translate(-17 -13)">' + CART(0, 0) + CART(12, 0) + CART(24, 0) + '</g>' + '<g class="an-x">' + CROIX.replace('-16 -16l32 32M16 -16l-32 32', '-46 -46l92 92M46 -46l-92 92') + '</g></g>' + LIB(120, 270, 'Chargée') +
            '<g transform="translate(320 160)"><circle r="70" class="f-carte s-trait" stroke-width="4"/><circle cx="0" cy="-36" r="14" class="f-trait"/><path d="M-22 -16h44l-6 46h-32Z" class="f-trait"/><path d="M-20 30l-6 34M20 30l6 34" class="s-trait" stroke-width="9"/><rect x="16" y="2" width="16" height="22" rx="3" class="f-acc"/><g class="an-x">' + CROIX.replace('-16 -16l32 32M16 -16l-32 32', '-46 -46l92 92M46 -46l-92 92') + '</g></g>' + LIB(320, 270, 'Portée sur vous') +
            '<g transform="translate(520 160)"><circle r="70" class="f-carte s-trait" stroke-width="4"/><rect x="-44" y="-18" width="88" height="12" class="f-trait"/><path d="M-4 -6h30l-4 52h-22Z" class="f-acc"/><g class="an-x">' + CROIX.replace('-16 -16l32 32M16 -16l-32 32', '-46 -46l92 92M46 -46l-92 92') + '</g></g>' + LIB(520, 270, 'Étui de ceinture') },
        { t: 'À retenir : vide, démontée ou verrouillée, dans sa mallette. Vérifiez-le à la page 6 du Manuel de tir sportif, puis refaites le QCM.',
          svg: [['Vide', 120], ['Démontée ou', 320], ['Dans une mallette', 520]].map(function (c, i) {
              return '<g class="an-r an-r' + (i + 1) + '"><circle cx="' + c[1] + '" cy="150" r="52" class="f-carte s-vert" stroke-width="5"/><g transform="translate(' + c[1] + ' 152) scale(1.6)">' + CHECK + '</g>' +
                LIB(c[1], 240, c[0]) + (i === 1 ? LIB(c[1], 272, 'verrouillée') : i === 2 ? LIB(c[1], 272, 'ou une housse') : '') + '</g>';
            }).join('') + LIB(320, 330, 'Manuel de tir sportif · page 6', 'an-pt') }
      ]
    }
  };

  /* ---------- styles ---------- */
  var css =
    '.anv{margin-top:.7rem;border:1px solid var(--line,#d0d4da);border-radius:12px;background:var(--card,#fff);padding:.6rem;max-width:720px}' +
    '.anv svg{display:block;width:100%;height:auto;background:var(--bg,#e9ecf0);border-radius:8px}' +
    '.anv-sub{min-height:3.2em;margin:.6rem .2rem .4rem;font-size:1.02rem;line-height:1.45}' +
    '.anv-bar{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem}' +
    '.anv-bar button{min-height:44px;padding:.4rem .9rem;border:2px solid var(--acc);border-radius:8px;background:transparent;color:var(--acc);font:inherit;font-weight:700;cursor:pointer}' +
    '.anv-bar button:hover,.anv-bar button:focus-visible{background:var(--acc);color:#fff}' +
    '.anv-bar button[aria-pressed="false"]{border-style:dashed}' +
    '.anv-pts{display:flex;gap:.35rem;margin-left:auto}.anv-pts span{width:12px;height:12px;border-radius:50%;border:2px solid var(--acc)}.anv-pts span.on{background:var(--acc)}' +
    '.f-metal{fill:#3b4350}.f-metal2{fill:#2b313a}.f-chg{fill:#555f6e}.f-laiton{fill:#c9962b}.f-plomb{fill:#7d828a}' +
    '.f-carte{fill:var(--card,#fff)}.f-acc{fill:var(--acc,#0369a1)}.f-acc2{fill:#0284c7}.f-trait{fill:var(--txt,#1b2430)}' +
    '.s-trait{stroke:var(--txt,#1b2430);stroke-linecap:round;stroke-linejoin:round}.s-gris{stroke:var(--mut,#5a6676)}.s-clair{stroke:#8b95a3;stroke-width:2}' +
    '.s-acc{stroke:var(--acc,#0369a1)}.s-vert{stroke:#2e7d32;fill-opacity:1;stroke-linecap:round;stroke-linejoin:round;fill:none}circle.s-vert{fill:var(--card,#fff)}' +
    '.s-rouge{stroke:#c4302b;stroke-linecap:round}' +
    '.an-txt{font:700 24px Luciole,system-ui,sans-serif;fill:var(--txt,#1b2430)}.an-pt{fill:var(--acc,#0369a1)}' +
    /* mouvements : seulement quand la scène est jouée */
    '.anv .sc{display:none}.anv .sc.on{display:inline}' +
    '.sc.on .an-voiture{animation:an-route 3.5s ease-in-out forwards}@keyframes an-route{from{transform:translateX(0)}to{transform:translateX(200px)}}' +
    '.sc.on .an-chg{animation:an-chg 1.4s .6s ease-in forwards}@keyframes an-chg{to{transform:translateY(90px);opacity:0}}' +
    '.sc.on .an-sort{opacity:0;animation:an-in .6s 1.8s forwards}' +
    '.sc.on .an-ok{opacity:0;animation:an-in .5s 2.6s forwards}' +
    '@keyframes an-in{to{opacity:1}}' +
    '.sc.on .an-demont .an-cul{animation:an-cul 3s .4s ease-in-out forwards}@keyframes an-cul{0%{transform:none}35%,60%{transform:translateX(70px);opacity:.45}100%{transform:none;opacity:1}}' +
    '.sc.on .an-verrou{opacity:0;animation:an-verrou .8s 3.6s ease-out forwards}@keyframes an-verrou{from{opacity:0;transform:translate(170px,40px) scale(1.25)}to{opacity:1;transform:translate(170px,90px) scale(1.25)}}' +
    '.sc.on .an-l1{opacity:0;animation:an-in .4s .8s forwards}.sc.on .an-l2{opacity:0;animation:an-in .4s 3.3s forwards}.sc.on .an-l3{opacity:0;animation:an-in .4s 3.9s forwards}' +
    '.sc.on .an-range{animation:an-range 1.6s .4s ease-in-out forwards}@keyframes an-range{to{transform:translate(220px,170px) scale(.9);opacity:.15}}' +
    '.an-couv{transform-origin:150px 170px}.sc.on .an-couv{transform:rotate(-50deg);animation:an-couv .8s 2s ease-in forwards}@keyframes an-couv{to{transform:none}}' +
    '.sc.on .an-x{opacity:0;animation:an-in .3s forwards}.sc.on g:nth-of-type(1) .an-x{animation-delay:.8s}.sc.on g:nth-of-type(2) .an-x{animation-delay:1.8s}.sc.on g:nth-of-type(3) .an-x{animation-delay:2.8s}' +
    '.sc.on .an-r{opacity:0;animation:an-in .5s forwards}.sc.on .an-r1{animation-delay:.3s}.sc.on .an-r2{animation-delay:1.3s}.sc.on .an-r3{animation-delay:2.3s}' +
    '@media (prefers-reduced-motion:reduce){.anv .sc.on *{animation:none!important;opacity:1!important}.anv .sc.on .an-chg,.anv .sc.on .an-range{opacity:0!important}.anv .sc.on .an-couv{transform:none}.anv .sc.on .an-range{opacity:0!important}}' +
    '@media (forced-colors:active){.anv svg *{forced-color-adjust:auto}}' +
    '@media print{.anv,.rv-anim{display:none!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- voix ---------- */
  var synth = ('speechSynthesis' in window && window.SpeechSynthesisUtterance) ? window.speechSynthesis : null;
  function voixFr() {
    if (!synth) return null;
    var vs = synth.getVoices().filter(function (v) { return /^fr/i.test(v.lang); });
    var pref = [/natural|neural|online/i, /google/i, /amélie|amelie|thomas|denise|henri|audrey|marie/i];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (pref[i].test(vs[j].name) && /fr-FR/i.test(vs[j].lang)) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/fr-FR/i.test(vs[k].lang)) return vs[k];
    return vs[0] || null;
  }
  if (synth && synth.onvoiceschanged !== undefined) synth.onvoiceschanged = function () {};

  var actif = null; /* un seul lecteur à la fois */

  function lecteur(cont, A) {
    var n = A.scenes.length, i = 0, joue = false, voix = !!synth, minuteur = null, jeton = 0;
    cont.innerHTML =
      '<div class="anv"><svg viewBox="0 0 640 360" role="img" aria-label="' + A.titre + '" fill="none">' +
      A.scenes.map(function (s, k) { return '<g class="sc" data-i="' + k + '">' + s.svg + '</g>'; }).join('') + '</svg>' +
      '<p class="anv-sub" aria-live="polite"></p>' +
      '<div class="anv-bar"><button type="button" class="anv-jouer">⏸ Pause</button><button type="button" class="anv-prec" aria-label="Image précédente">◀</button><button type="button" class="anv-suiv" aria-label="Image suivante">▶</button>' +
      '<button type="button" class="anv-voix" aria-pressed="' + voix + '"' + (synth ? '' : ' hidden') + '>🔊 Voix</button>' +
      '<span class="anv-pts" aria-hidden="true">' + A.scenes.map(function () { return '<span></span>'; }).join('') + '</span></div></div>';
    var sc = cont.querySelectorAll('.sc'), sub = cont.querySelector('.anv-sub'), pts = cont.querySelectorAll('.anv-pts span'),
      bJ = cont.querySelector('.anv-jouer'), bV = cont.querySelector('.anv-voix');

    function stopTout() { jeton++; clearTimeout(minuteur); if (synth) synth.cancel(); }
    function suivant() { if (i < n - 1) montre(i + 1, true); else { joue = false; maj(); } }
    function montre(k, lire) {
      stopTout(); i = k;
      sc.forEach(function (g, j) { g.classList.remove('on'); if (j === k) { void g.getBBox; g.classList.add('on'); } });
      /* relancer les animations CSS de la scène */
      var g = sc[k]; g.classList.remove('on'); void g.getBoundingClientRect(); g.classList.add('on');
      pts.forEach(function (p, j) { p.classList.toggle('on', j === k); });
      sub.textContent = A.scenes[k].t;
      joue = lire; maj();
      if (!lire) return;
      var t = A.scenes[k].t, mon = jeton;
      if (voix && synth) {
        var u = new SpeechSynthesisUtterance(t), v = voixFr();
        if (v) u.voice = v; u.lang = v ? v.lang : 'fr-FR'; u.rate = 0.95;
        u.onend = function () { if (mon === jeton && joue) minuteur = setTimeout(suivant, 900); };
        u.onerror = function () { if (mon === jeton && joue) minuteur = setTimeout(suivant, Math.max(4500, t.length * 60)); };
        synth.speak(u);
      } else {
        minuteur = setTimeout(suivant, Math.max(4500, t.length * 60));
      }
    }
    function maj() { bJ.textContent = joue ? '⏸ Pause' : (i === n - 1 && !joue ? '↻ Revoir' : '▶ Lecture'); }
    bJ.addEventListener('click', function () {
      if (joue) { stopTout(); joue = false; maj(); }
      else montre(i === n - 1 ? 0 : i, true);
    });
    cont.querySelector('.anv-prec').addEventListener('click', function () { montre(Math.max(0, i - 1), joue); });
    cont.querySelector('.anv-suiv').addEventListener('click', function () { montre(Math.min(n - 1, i + 1), joue); });
    bV.addEventListener('click', function () { voix = !voix; bV.setAttribute('aria-pressed', voix); bV.textContent = voix ? '🔊 Voix' : '🔇 Sans voix'; if (joue) montre(i, true); });
    montre(0, true);
    return { stop: function () { stopTout(); joue = false; } };
  }

  btns.forEach(function (b) {
    var A = ANIMS[b.getAttribute('data-anim')];
    if (!A) { b.hidden = true; return; }
    var cont = b.closest('.rv').querySelector('.rv-anim-vue'), L = null;
    b.addEventListener('click', function () {
      var ouvert = b.getAttribute('aria-expanded') === 'true';
      if (ouvert) {
        if (L) L.stop(); cont.hidden = true; cont.innerHTML = ''; L = null; actif = null;
        b.setAttribute('aria-expanded', 'false'); b.textContent = '▶ Revoir en animation'; return;
      }
      if (actif && actif.b !== b) actif.b.click();
      cont.hidden = false; L = lecteur(cont, A); actif = { b: b };
      b.setAttribute('aria-expanded', 'true'); b.textContent = 'Fermer l’animation';
    });
  });
})();
