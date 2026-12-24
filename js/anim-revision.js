/* MonTirSportif – QCM : « Comprendre en animation » dans la révision de l'accueil.
   Pédagogie : on ne donne pas la réponse du QCM. Chaque animation part d'une situation réelle,
   montre ce qui peut arriver, laisse un temps pour réfléchir (« À vous de réfléchir »), puis explique
   le bon comportement et pourquoi, et se termine par des gestes à mémoriser.
   Dessins en SVG, textes lus par la synthèse vocale du navigateur (rien n'est envoyé) ; sans voix,
   les sous-titres défilent seuls. Les scènes de chaque question sont dans ANIMS (bouton data-anim="q1").
   Mouvements : classes génériques a-in (apparaît), a-mv (se déplace de --dx/--dy ; a-out2 : et disparaît),
   a-sh (tremble), a-pu (clignote), a-tg (bascule de --r), retardées par style="animation-delay:…". */
(function () {
  var btns = document.querySelectorAll('.rv-anim');
  if (!btns.length) return;

  /* ---------- petits outils de dessin ---------- */
  function d(s) { return 'style="animation-delay:' + s + 's"'; }
  function mv(dx, dy, s, dur) { return 'style="--dx:' + dx + 'px;--dy:' + dy + 'px;animation-delay:' + (s || 0) + 's;animation-duration:' + (dur || 1.2) + 's"'; }
  function T(x, y, t, cls, ext) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" class="an-txt ' + (cls || '') + '" ' + (ext || '') + '>' + t + '</text>'; }
  function titre(t, cls) { return '<g><rect x="16" y="14" width="' + Math.round(t.length * 11.5 + 40) + '" height="40" rx="20" class="' + (cls || 'f-acc') + '"/><text x="31" y="41" class="an-tit">' + t + '</text></g>'; }
  function sol(y) { return '<line x1="10" y1="' + y + '" x2="630" y2="' + y + '" class="s-gris" stroke-width="4"/>'; }

  /* pistolet semi-automatique (≈ 196 × 130), canon à droite */
  function PIST(o) {
    o = o || {};
    return '<g>' +
      '<g class="' + (o.culCls || '') + '" ' + (o.culSt || '') + '><rect x="0" y="0" width="196" height="32" rx="5" class="f-metal"/><path d="M120 6h60M120 12h60" class="s-clair"/></g>' +
      '<path d="M18 32H176V48H104C100 48 98 50 98 54V56H70L64 128H22L32 48C28 44 22 40 18 32Z" class="f-metal2"/>' +
      '<path d="M70 50C68 80 110 80 112 50" class="s-trait" stroke-width="6"/><path d="M86 52C90 60 88 66 82 70" class="s-trait" stroke-width="5"/>' +
      (o.vide ? '' : '<g class="' + (o.chgCls || '') + '" ' + (o.chgSt || '') + '><path d="M36 62H62L58 126H31Z" class="f-chg"/><rect x="27" y="122" width="36" height="9" rx="3" class="f-metal"/></g>') +
      (o.balle ? '<g class="' + (o.balleCls || '') + '" ' + (o.balleSt || '') + '><rect x="104" y="6" width="30" height="14" rx="3" class="f-laiton s-rouge" stroke-width="3"/></g>' : '') +
      (o.verrou ? '<g class="' + (o.verrouCls || '') + '" ' + (o.verrouSt || '') + '>' + VERROU(91, 60) + '</g>' : '') +
      '</g>';
  }
  function VERROU(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="17" class="f-acc s-trait" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="5" class="f-carte"/><path d="M' + (x - 11) + ' ' + (y - 14) + 'v-12a11 11 0 0 1 22 0v12" class="s-trait" stroke-width="5" fill="none"/>'; }
  function CART(x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><rect x="0" y="0" width="10" height="26" rx="2" class="f-laiton"/><path d="M0 8Q5 -6 10 8Z" class="f-plomb"/></g>'; }
  function VOIT(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M0 56v-26l22 -6l18 -22h62l26 26h20v28Z" class="f-acc"/><path d="M46 8h20v18h-34ZM72 8h26l18 18h-44Z" class="f-carte"/><circle cx="28" cy="57" r="13" class="f-trait"/><circle cx="120" cy="57" r="13" class="f-trait"/></g>'; }
  function MAISON(x, y) { return '<path d="M' + x + ' ' + y + 'v-90l60 -50l60 50v90Z" class="f-carte s-trait" stroke-width="5"/><rect x="' + (x + 45) + '" y="' + (y - 50) + '" width="30" height="50" class="f-acc"/>'; }
  function CIBLE(x, y) { return '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y - 90) + '" class="s-trait" stroke-width="6"/><circle cx="' + x + '" cy="' + (y - 115) + '" r="36" class="f-carte s-trait" stroke-width="5"/><circle cx="' + x + '" cy="' + (y - 115) + '" r="22" class="s-acc" stroke-width="5"/><circle cx="' + x + '" cy="' + (y - 115) + '" r="8" class="f-acc"/>'; }
  function PERS(x, y, cls, ext) { return '<g transform="translate(' + x + ' ' + y + ')"><circle cx="0" cy="-74" r="14" class="' + (cls || 'f-trait') + '"/><path d="M-18 -56h36l-5 38h-26Z" class="' + (cls || 'f-trait') + '"/><path d="M-8 -18l-3 18M8 -18l3 18" class="s-trait" stroke-width="8"/>' + (ext || '') + '</g>'; }
  function MAL(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><path d="M44 0v-12h32v12" class="s-trait" stroke-width="6" fill="none"/><rect x="0" y="0" width="120" height="60" rx="9" class="f-acc s-trait" stroke-width="4"/><rect x="52" y="10" width="16" height="12" rx="2" class="f-carte"/></g>'; }
  function BULLE(x, y, t, cls, ext) { return '<g ' + (ext || '') + ' class="' + (cls || '') + '"><circle cx="' + x + '" cy="' + y + '" r="24" class="f-carte s-trait" stroke-width="4"/><text x="' + x + '" y="' + (y + 11) + '" text-anchor="middle" class="an-big">' + t + '</text></g>'; }
  function DANGER(x, y, ext) { return '<g ' + (ext || '') + ' class="a-in"><path d="M' + x + ' ' + (y - 30) + 'l32 56h-64Z" class="f-jaune s-trait" stroke-width="4"/><text x="' + x + '" y="' + (y + 20) + '" text-anchor="middle" class="an-big">!</text></g>'; }
  function OEIL(x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-30 0Q0 -26 30 0Q0 26 -30 0Z" class="f-carte s-trait" stroke-width="4"/><circle r="10" class="f-acc"/><circle r="4" class="f-trait"/></g>'; }
  function COCHE(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><circle r="26" class="f-carte s-vert" stroke-width="5"/><path d="M-12 0l8 9l15 -18" class="s-vert" stroke-width="6"/></g>'; }
  function CLE(x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><circle r="9" class="s-trait" stroke-width="4"/><path d="M9 0h24M26 0v8M33 0v6" class="s-trait" stroke-width="4"/></g>'; }

  var ANIMS = {
    q1: {
      titre: 'Comprendre le transport de l’arme, de chez vous au stand',
      scenes: [
        { t: 'Vous partez de chez vous pour aller tirer, votre arme avec vous. Route, arrêts, parking : le trajet peut durer une demi-heure ou plus. Pendant tout ce temps, votre arme ne sert à rien. Que peut-il arriver en chemin ?',
          svg: titre('La situation') + sol(290) + MAISON(40, 290) + T(100, 325, 'Chez vous') + CIBLE(560, 290) + T(560, 325, 'Le stand') +
            '<path d="M200 302h330" class="s-gris" stroke-width="3" stroke-dasharray="14 12"/>' +
            '<g class="a-mv" ' + mv(220, 0, .3, 3.2) + '>' + VOIT(180, 220) + '</g>' +
            '<g class="a-in" ' + d(1.6) + '><circle cx="365" cy="120" r="30" class="f-carte s-trait" stroke-width="4"/><path d="M365 100v20l14 8" class="s-trait" stroke-width="4"/>' + T(365, 178, '30 min et plus', 'an-pt') + '</g>' +
            BULLE(470, 150, '?', 'a-in', d(3.6)) },

        { t: 'Première situation : un freinage, un nid-de-poule, une arme qui tombe quand on la sort de la voiture. Si une cartouche est dans l’arme, un coup peut partir. À vous de réfléchir : comment être sûr que cela ne peut pas arriver ?',
          pense: true,
          svg: titre('Situation 1 : un choc en route', 'f-rouge') + sol(300) + '<path d="M200 300q40 -22 80 0" class="f-gris"/>' +
            '<g class="a-sh" ' + d(.6) + '>' + VOIT(30, 230) + '</g>' +
            '<g transform="translate(330 80)"><rect x="-20" y="-16" width="290" height="196" rx="16" class="f-carte s-gris" stroke-width="3"/>' +
            '<g class="a-tg" style="--r:12deg;animation-delay:.6s;transform-origin:100px 60px">' + PIST({ balle: true, balleCls: 'a-pu', balleSt: d(1.2) }) + '</g>' +
            T(125, 165, 'Une cartouche dans la chambre', 'an-rouge a-in', d(1.6)) + '</g>' +
            DANGER(230, 140, d(2.2)) },

        { t: 'Le bon réflexe se prend à la maison, avant de partir. On retire le chargeur, on ouvre la culasse, et on regarde dans la chambre pour vérifier qu’elle est vide. Les cartouches voyagent à part. Une arme sans munition ne peut pas tirer, même si elle tombe.',
          svg: titre('Le bon réflexe : vérifier', 'f-vert') +
            '<g transform="translate(150 90) scale(1.3)">' + PIST({ chgCls: 'a-mv a-out2', chgSt: mv(0, 80, .5, 1.2), culCls: 'a-mv', culSt: mv(-28, 0, 2, .8) }) + '</g>' +
            '<g class="a-in" ' + d(2.6) + '>' + OEIL(480, 110) + '<path d="M448 112h-60" class="s-acc" stroke-width="3" stroke-dasharray="6 6"/></g>' +
            '<g class="a-in" ' + d(3.4) + '>' + COCHE(480, 195) + T(480, 250, 'Chambre vide') + '</g>' +
            '<g class="a-in" ' + d(4.2) + '><rect x="60" y="270" width="90" height="46" rx="8" class="f-carte s-trait" stroke-width="4"/>' + CART(80, 280) + CART(98, 280) + CART(116, 280) + T(105, 342, 'Cartouches à part', 'an-pt-s') + '</g>' },

        { t: 'Deuxième situation : pendant un arrêt, on force votre voiture et on emporte la mallette. La personne qui la vole a maintenant votre arme entre les mains. À vous de réfléchir : comment faire pour qu’elle ne puisse pas s’en servir ?',
          pense: true,
          svg: titre('Situation 2 : le vol', 'f-rouge') + sol(300) + VOIT(40, 210, 1.3) +
            '<g class="a-in" ' + d(.4) + '><path d="M120 232l14 -10l-6 16l16 -4" class="s-rouge" stroke-width="4" fill="none"/></g>' +
            '<g class="a-mv" ' + mv(-170, 0, .3, 1.6) + '>' + PERS(560, 300, 'f-voleur', '<rect x="-17" y="-94" width="34" height="11" rx="4" class="f-voleur"/>') + '</g>' +
            '<g class="a-mv" ' + mv(190, 20, 2.2, 1.4) + '>' + MAL(170, 222, .7) + '</g>' +
            BULLE(470, 120, '?', 'a-in', d(3.8)) },

        { t: 'Le bon réflexe : rendre l’arme inutilisable tout de suite. On retire une pièce, par exemple la culasse, ou on pose un verrou de pontet. La clé, ou la pièce retirée, reste avec vous, pas dans la mallette. Même volée, l’arme ne peut pas servir immédiatement.',
          svg: titre('Le bon réflexe : bloquer', 'f-vert') +
            '<g transform="translate(70 100) scale(1.15)">' + PIST({ vide: true, verrou: true, verrouCls: 'a-mv', verrouSt: 'style="--dx:0px;--dy:0px;animation-name:an-pose;animation-duration:.9s;animation-delay:.6s"' }) + '</g>' +
            '<g class="a-in" ' + d(1.2) + '>' + T(185, 285, 'Verrou de pontet') + '</g>' +
            '<g class="a-in" ' + d(2.6) + '>' + T(385, 175, 'ou', 'an-pt') + '</g>' +
            '<g class="a-in" ' + d(3.2) + '><g transform="translate(430 110) scale(.8)"><rect x="0" y="0" width="196" height="32" rx="5" class="f-metal"/><path d="M120 6h60M120 12h60" class="s-clair"/></g>' + T(510, 180, 'Pièce retirée') + '</g>' +
            '<g class="a-in" ' + d(4.6) + '>' + PERS(580, 340, 'f-acc') + CLE(480, 290) + T(470, 330, 'La clé reste avec vous', 'an-pt-s') + '</g>' },

        { t: 'Troisième situation : une arme portée à la ceinture sur une aire d’autoroute, ou posée en vue dans la voiture. Les gens s’inquiètent, et la police peut intervenir. Votre licence vous permet de transporter votre arme jusqu’au stand, pas de la porter sur vous. À vous de réfléchir : comment la transporter ?',
          pense: true,
          svg: titre('Situation 3 : une arme visible', 'f-rouge') + sol(310) +
            PERS(320, 310, 'f-trait', '<rect x="14" y="-46" width="14" height="22" rx="3" class="f-metal"/><path d="M26 -46h12v8h-12Z" class="f-metal"/>') +
            '<g class="a-in" ' + d(.8) + '><circle cx="342" cy="268" r="28" class="s-rouge" stroke-width="4" fill="none"/></g>' +
            PERS(130, 310, 'f-gris2') + PERS(510, 310, 'f-gris2') +
            '<g class="a-in" ' + d(1.6) + '>' + BULLE(160, 190, '!') + BULLE(480, 190, '!') + '</g>' +
            '<g class="a-in" ' + d(2.6) + '><g class="a-pu"><rect x="560" y="80" width="48" height="22" rx="6" class="f-bleu"/></g>' + T(584, 130, 'Police', 'an-pt-s') + '</g>' },

        { t: 'Le bon réflexe : l’arme voyage cachée, rangée dans une mallette ou une housse fermée, jamais sur vous. Dans la voiture, elle reste à l’abri des regards. Personne ne la voit, personne ne s’inquiète. Transporter, ce n’est pas porter.',
          svg: titre('Le bon réflexe : ranger', 'f-vert') + sol(310) +
            '<g class="a-mv" ' + mv(170, 0, .4, 2.4) + '>' + PERS(160, 310, 'f-trait') + MAL(172, 240, .5) + '</g>' +
            PERS(60, 310, 'f-gris2') + VOIT(430, 228, 1.2) +
            '<g class="a-in" ' + d(3) + '>' + COCHE(60, 180, .8) + '</g>' +
            '<g class="a-in" ' + d(3.6) + '><rect x="160" y="74" width="320" height="50" rx="25" class="f-carte s-acc" stroke-width="4"/>' + T(320, 107, 'Transporter ≠ porter', 'an-pt') + '</g>' },

        { t: 'Avant chaque départ, trois gestes, toujours dans le même ordre. Un : je vérifie que l’arme est vide. Deux : je la bloque. Trois : je la range, cachée et fermée. Vérifier, bloquer, ranger.',
          svg: titre('À mémoriser : avant chaque départ') +
            [['1', 'Vérifier', 120, OEIL(0, 0)], ['2', 'Bloquer', 320, VERROU(0, 6)], ['3', 'Ranger', 520, MAL(-48, -18, .8)]].map(function (c, i) {
              return '<g class="a-in" ' + d(1 + i * 2.2) + '><circle cx="' + c[2] + '" cy="175" r="70" class="f-carte s-acc" stroke-width="6"/>' +
                '<g transform="translate(' + c[2] + ' 175) scale(1.3)">' + c[3] + '</g>' +
                '<circle cx="' + (c[2] - 52) + '" cy="117" r="20" class="f-acc"/><text x="' + (c[2] - 52) + '" y="125" text-anchor="middle" class="an-num">' + c[0] + '</text>' +
                T(c[2], 290, c[1], 'an-mot') + '</g>' + (i < 2 ? '<g class="a-in" ' + d(2 + i * 2.2) + '><path d="M' + (c[2] + 76) + ' 175h42m-12 -10l12 10l-12 10" class="s-acc" stroke-width="5"/></g>' : '');
            }).join('') },

        { t: 'À vous maintenant. La prochaine fois que vous partez au stand, faites ces trois gestes en les disant à voix haute : vérifier, bloquer, ranger. Ensuite, lisez la page 6 du Manuel de tir sportif, et refaites le QCM.',
          svg: titre('À vous') +
            '<rect x="80" y="70" width="150" height="250" rx="6" class="f-carte s-trait" stroke-width="5"/><circle cx="212" cy="200" r="6" class="f-trait"/>' + T(155, 345, 'Votre porte') +
            '<g class="a-tg" style="--r:-4deg;animation-delay:.4s;transform-origin:155px 100px"><rect x="105" y="100" width="100" height="100" class="f-jaune"/>' +
            '<text x="155" y="135" text-anchor="middle" class="an-post">Vérifier</text><text x="155" y="160" text-anchor="middle" class="an-post">Bloquer</text><text x="155" y="185" text-anchor="middle" class="an-post">Ranger</text></g>' +
            '<g class="a-in" ' + d(2.2) + '><rect x="300" y="110" width="110" height="150" rx="6" class="f-carte s-trait" stroke-width="4"/><path d="M318 140h74M318 160h74M318 180h60M318 200h74M318 220h50" class="s-gris" stroke-width="4"/>' + T(355, 290, 'Page 6') + '</g>' +
            '<g class="a-in" ' + d(3.6) + '><rect x="450" y="130" width="140" height="110" rx="14" class="f-acc"/><text x="520" y="198" text-anchor="middle" class="an-qcm">QCM</text>' + T(520, 290, 'Refaites-le') + '</g>' }
      ]
    }
  };

  /* ---------- dessins communs aux questions 2 à 15 ---------- */
  function G(x, y, s, c) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + c + '</g>'; }
  function IN(s, c) { return '<g class="a-in" ' + d(s) + '>' + c + '</g>'; }
  function MV(dx, dy, s, dur, c, cls) { return '<g class="a-mv ' + (cls || '') + '" ' + mv(dx, dy, s, dur) + '>' + c + '</g>'; }
  function DRAP(x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 0v-34" class="s-orange" stroke-width="5"/><path d="M0 -36h34l-9 10l9 10h-34Z" class="f-orange"/></g>'; }
  /* pistolet culasse ouverte et maintenue, sans chargeur ; drap : avec drapeau de sécurité */
  function POUV(drap) { return (drap ? DRAP(118, 6) : '') + PIST({ vide: true, culSt: 'transform="translate(-28 0)"' }) + '<rect x="104" y="6" width="30" height="13" rx="3" class="f-carte s-trait" stroke-width="2"/>'; }
  /* tireur de profil, tourné vers la droite, pieds en y ; o.bras : tendu, leve, bas ; o.arme : pistolet en main */
  function TIR(x, y, o) {
    o = o || {}; var c = o.cls || 'f-trait', sc = c === 'f-gris2' ? 's-gris2' : c === 'f-acc' ? 's-acc' : 's-trait';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (o.g ? -1 : 1) * (o.s || 1) + ' ' + (o.s || 1) + ')"><circle cx="0" cy="-112" r="15" class="' + c + '"/>' +
      '<path d="M-14 -92h28l-3 48h-22Z" class="' + c + '"/><path d="M-6 -46l-8 46M6 -46l8 46" class="' + sc + '" stroke-width="9"/>' +
      (o.leve ? '<path d="M-6 -86L-22 -112L-18 -146" class="' + sc + '" stroke-width="9"/>' : '') +
      (o.bras === 'bas' ? '<path d="M4 -86L14 -48" class="' + sc + '" stroke-width="9"/>' : o.bras === 'non' ? '' : '<path d="M4 -86H56" class="' + sc + '" stroke-width="9"/>') +
      (o.arme ? '<g transform="translate(52 -98) scale(.2)">' + PIST() + '</g>' : '') + (o.plus || '') + '</g>';
  }
  function TABLE(x, y, l) { return '<path d="M' + x + ' ' + y + 'h' + (l || 120) + '" class="s-trait" stroke-width="8"/><path d="M' + (x + 12) + ' ' + y + 'v66M' + (x + (l || 120) - 12) + ' ' + y + 'v66" class="s-trait" stroke-width="5"/>'; }
  function LIGNE(x) { return '<path d="M' + x + ' 90V300" class="s-rouge" stroke-width="3" stroke-dasharray="8 8"/>'; }
  function COFFRE(x, y, s, cont) { return G(x, y, s, '<rect x="0" y="0" width="130" height="150" rx="8" class="f-metal s-trait" stroke-width="4"/><rect x="12" y="12" width="106" height="126" rx="4" class="f-chg"/>' + (cont || '<circle cx="65" cy="70" r="22" class="f-carte s-trait" stroke-width="4"/><path d="M65 54v32M49 70h32" class="s-trait" stroke-width="4"/><circle cx="65" cy="112" r="6" class="f-carte"/>')); }
  function LUN(x, y, s) { return G(x, y, s, '<path d="M-46 -14h40v16a20 16 0 0 1 -40 0ZM6 -14h40v16a20 16 0 0 1 -40 0Z" class="f-ciel s-trait" stroke-width="5"/><path d="M-6 -8h12M-46 -10l-10 -4M46 -10l10 -4" class="s-trait" stroke-width="5"/>'); }
  function CASQ(x, y, s) { return G(x, y, s, '<path d="M-32 10V-4a32 32 0 0 1 64 0V10" class="s-trait" stroke-width="7"/><rect x="-44" y="0" width="22" height="34" rx="9" class="f-acc s-trait" stroke-width="3"/><rect x="22" y="0" width="22" height="34" rx="9" class="f-acc s-trait" stroke-width="3"/>'); }
  function NON(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="s-rouge" stroke-width="7"/><path d="M' + (x - r * .7) + ' ' + (y - r * .7) + 'L' + (x + r * .7) + ' ' + (y + r * .7) + '" class="s-rouge" stroke-width="7"/>'; }
  function BOITE(x, y, s) { return G(x, y, s, '<path d="M8 4v-26M22 4v-26M36 4v-26M50 4v-26M64 4v-26M78 4v-26" stroke="#c9962b" stroke-width="9"/><rect x="0" y="0" width="86" height="42" rx="6" class="f-carte s-trait" stroke-width="4"/><rect x="12" y="12" width="62" height="18" rx="3" class="f-laiton"/>'); }
  function CIBS(x, y, s) { return G(x, y, s, '<circle r="30" class="f-carte s-trait" stroke-width="5"/><circle r="17" class="s-acc" stroke-width="5"/><circle r="6" class="f-acc"/>'); }
  function DOIGT(x, y, a) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (a || 0) + ')"><rect x="0" y="-9" width="78" height="18" rx="9" class="f-peau s-trait" stroke-width="3"/><path d="M62 -4h8" class="s-trait" stroke-width="2"/></g>'; }
  function ENFANT(x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><circle cx="0" cy="-62" r="14" class="f-acc"/><path d="M-13 -46h26l-4 26h-18Z" class="f-acc"/><path d="M-6 -20v20M6 -20v20M10 -42l22 -12" class="s-acc" stroke-width="7"/></g>'; }
  /* personnage de face, à la taille de TIR */
  function PG(x, y, cls, ext) { return G(x, y, 1.2, PERS(0, 0, cls, ext)); }
  function VOLEUR(x, y) { return PG(x, y, 'f-voleur', '<rect x="-17" y="-80" width="34" height="9" rx="3" class="f-carte"/>'); }
  /* carabine (≈ 330 × 70), canon à droite ; vide : sans culasse */
  function CARA(o) { o = o || {}; return '<g><path d="M0 26L10 22L96 14H190V30H150L120 34L104 40L92 62H78L84 38L16 64L4 62Z" class="f-bois s-trait" stroke-width="2"/><rect x="118" y="6" width="212" height="9" rx="3" class="f-metal"/><rect x="104" y="4" width="66" height="13" rx="3" class="f-metal2"/><path d="M112 34q2 14 18 12q10 -2 8 -14" class="s-trait" stroke-width="4"/>' + (o.sans ? '<rect x="108" y="6" width="34" height="8" rx="2" class="f-carte"/>' : '<path d="M124 10v-12" class="s-trait" stroke-width="5"/><circle cx="124" cy="-4" r="5" class="f-metal2"/>') + '<rect x="314" y="-3" width="6" height="10" class="f-metal"/></g>'; }
  function CULA(x, y, s) { return G(x, y, s, '<rect x="0" y="0" width="70" height="14" rx="5" class="f-metal s-trait" stroke-width="2"/><path d="M52 14v18" class="s-trait" stroke-width="6"/><circle cx="52" cy="35" r="7" class="f-metal2"/>'); }

  /* petits dessins des ronds « À mémoriser », centrés sur 0,0 */
  var IC = {
    canon: G(-44, -14, .27, PIST()) + CIBS(28, 0, .6),
    drap: G(-24, -4, .29, POUV(true)), oeil: OEIL(0, 0), coffre: COFFRE(-24, -28, .37), cadenas: VERROU(0, 6), mal: MAL(-42, -14, .7),
    cart: '<g transform="translate(-26 -14)">' + CART(0, 0) + CART(20, 0) + CART(40, 0) + '</g>', lun: LUN(0, 2, .75), casq: CASQ(0, -4, .9),
    leve: TIR(4, 42, { s: .55, leve: true, bras: 'non' }), pers: PERS(0, 44), non: NON(0, 0, 30),
    main: G(-26, -8, .3, PIST()) + NON(0, 4, 38), chg: G(-14, -36, 1, '<path d="M6 0H32L28 64H1Z" class="f-chg"/><rect x="-3" y="60" width="36" height="9" rx="3" class="f-metal"/><path d="M8 -4h22" stroke="#c9962b" stroke-width="7"/>'),
    ouvrir: G(-24, -14, .29, POUV(false)), doigt: G(-40, -22, .4, PIST()) + G(-24, -6, .5, DOIGT(0, 0, 0)), boite: BOITE(-36, -8, .85), cible: CIBS(0, 0, 1.1),
    cula: CULA(-36, -14, 1), attache: G(-46, -6, .28, CARA()) + VERROU(0, 24), table: G(-26, -26, .28, POUV(true)) + '<path d="M-42 16h84M-34 16v20M34 16v20" class="s-trait" stroke-width="6"/>',
    horloge: '<circle r="30" class="f-carte s-trait" stroke-width="5"/><path d="M0 -18V0l12 9" class="s-trait" stroke-width="5"/>', regle: '<rect x="-24" y="-32" width="48" height="64" rx="5" class="f-carte s-trait" stroke-width="4"/><path d="M-14 -16h28M-14 -2h28M-14 12h18" class="s-acc" stroke-width="5"/>',
    prete: G(-40, -22, .4, PIST({ balle: true })) , zone: '<rect x="-34" y="-30" width="68" height="60" rx="6" class="s-acc" stroke-width="5" stroke-dasharray="10 7"/>' + CIBS(0, 0, .6)
  };
  /* ronds numérotés ; c = [[mots (« | » : à la ligne), dessin], …] ; signe : 'ou' à la place des flèches */
  function MEMO(t, c, signe) {
    var n = c.length, q = n === 4, r = q ? 60 : 70, pas = q ? 152 : 200, x0 = 320 - pas * (n - 1) / 2;
    return titre(t) + c.map(function (e, i) {
      var x = x0 + i * pas, k = r * .74;
      return '<g class="a-in" ' + d(1 + i * 2) + '><circle cx="' + x + '" cy="170" r="' + r + '" class="f-carte s-acc" stroke-width="6"/>' + G(x, 170, q ? 1 : 1.2, e[1]) +
        '<circle cx="' + (x - k) + '" cy="' + (170 - k) + '" r="19" class="f-acc"/><text x="' + (x - k) + '" y="' + (178 - k) + '" text-anchor="middle" class="an-num">' + (i + 1) + '</text>' +
        e[0].split('|').map(function (m, j) { return T(x, 170 + r + 36 + j * 27, m, 'an-pt'); }).join('') + '</g>' +
        (i < n - 1 ? '<g class="a-in" ' + d(2 + i * 2) + '>' + (signe ? T(x + pas / 2, 178, signe) : '<path d="M' + (x + r + 6) + ' 170h' + (pas - 2 * r - 14) + 'm-9 -9l9 9l-9 9" class="s-acc" stroke-width="5"/>') + '</g>' : '');
    }).join('');
  }
  /* dernière image : les mots à garder, la page du manuel, le QCM */
  function AVOUS(mots, page) {
    return titre('À vous') + '<g class="a-tg" style="--r:-4deg;animation-delay:.4s;transform-origin:145px 90px"><rect x="35" y="90" width="220" height="170" class="f-jaune"/>' +
      mots.map(function (m, i) { return '<text x="145" y="' + (178 - (mots.length - 1) * 19 + i * 38) + '" text-anchor="middle" class="an-post an-post2">' + m + '</text>'; }).join('') + '</g>' + T(145, 300, 'À dire à voix haute') +
      IN(2.2, '<rect x="300" y="100" width="110" height="150" rx="6" class="f-carte s-trait" stroke-width="4"/><path d="M318 130h74M318 150h74M318 170h60M318 190h74M318 210h50" class="s-gris" stroke-width="4"/>' + T(355, 300, 'Page ' + page)) +
      IN(3.6, '<rect x="455" y="120" width="140" height="110" rx="14" class="f-acc"/><text x="525" y="188" text-anchor="middle" class="an-qcm">QCM</text>' + T(525, 300, 'Refaites-le'));
  }
  function FIN(page) { return ' Ensuite, lisez la page ' + page + ' du Manuel de tir sportif, et refaites le QCM.'; }
  /* décor : le pas de tir (table, ligne de tir, cible à droite) */
  function PAS() { return sol(300) + TABLE(190, 234, 130) + LIGNE(345) + CIBLE(580, 300); }

  ANIMS.q2 = { titre: 'Comprendre le transport des munitions', scenes: [
    { t: 'La veille d’un entraînement, vous préparez vos affaires. Sur la table : votre arme, sa mallette et vos cartouches. Dans la mallette, il reste de la place. Est-ce une bonne idée de tout mettre ensemble ?',
      svg: titre('La situation') + '<path d="M40 270h560" class="s-trait" stroke-width="8"/>' + G(60, 160, .8, PIST({ vide: true })) + IN(1, MAL(270, 185, 1.3)) + IN(2, BOITE(480, 226, 1)) + BULLE(350, 110, '?', 'a-in', d(3.6)) },
    { t: 'Imaginez que cette mallette tombe entre d’autres mains : un enfant curieux, ou un voleur. L’arme et les cartouches sont réunies, il ne manque rien pour tirer. À vous de réfléchir : comment rendre cela impossible ?', pense: true,
      svg: titre('Le risque : tout au même endroit', 'f-rouge') + sol(300) + '<rect x="200" y="100" width="250" height="150" rx="14" class="f-carte s-trait" stroke-width="5"/>' + G(215, 120, .62, PIST({ vide: true })) + IN(1, G(368, 150, 1.4, CART(0, 0) + CART(16, 0) + CART(32, 0))) + ENFANT(110, 300) + MV(-60, 0, .6, 1.4, VOLEUR(590, 300)) + DANGER(325, 218, d(2.4)) },
    { t: 'Le bon réflexe : séparer. L’arme, vide, va dans sa mallette ou sa housse. Les munitions vont ailleurs, dans leur propre boîte. Chacun son contenant.',
      svg: titre('Le bon réflexe : séparer', 'f-vert') + '<path d="M320 90V290" class="s-gris" stroke-width="4" stroke-dasharray="10 10"/>' + MV(0, 0, 0, 1, '<rect x="45" y="110" width="220" height="130" rx="12" class="f-carte s-acc" stroke-width="5"/>' + G(75, 128, .75, PIST({ vide: true }))) + T(155, 285, 'L’arme, vide') + IN(2.2, BOITE(415, 165, 1.4) + T(475, 285, 'Les munitions, à part')) },
    { t: 'Pourquoi ? Une arme sans cartouche ne peut pas tirer, et une cartouche sans arme non plus. Séparées, elles donnent du temps et évitent l’accident. C’est vrai pour un long trajet comme pour cinq minutes de route.',
      svg: titre('Pourquoi séparer ?', 'f-vert') + G(50, 120, .8, PIST({ vide: true })) + T(125, 265, 'Seule') + IN(1, COCHE(125, 85, .7)) + IN(1.8, G(300, 120, 2.2, CART(0, 0)) + G(330, 120, 2.2, CART(0, 0)) + T(327, 265, 'Seules') + COCHE(327, 72, .7)) + IN(3.4, G(465, 135, .55, PIST({ vide: true })) + G(585, 148, 1.6, CART(0, 0)) + T(530, 265, 'Ensemble', 'an-rouge') + DANGER(530, 80, d(3.6))) },
    { t: 'Avant de partir : un, l’arme est vide dans sa mallette. Deux, les munitions sont dans une autre boîte. Trois, je contrôle une dernière fois qu’aucune cartouche ne traîne avec l’arme.',
      svg: MEMO('À mémoriser', [['L’arme|dans sa mallette', IC.mal], ['Les munitions|dans leur boîte', IC.boite], ['Un dernier|contrôle', IC.oeil]]) },
    { t: 'À vous maintenant. En préparant votre prochain entraînement, dites-le à voix haute : l’arme d’un côté, les munitions de l’autre.' + FIN(6), svg: AVOUS(['L’arme', 'd’un côté,', 'les munitions', 'de l’autre'], 6) }
  ] };

  ANIMS.q3 = { titre: 'Comprendre l’arrivée au stand', scenes: [
    { t: 'Vous arrivez au stand avec votre mallette. Avant le pas de tir, il y a le parking, l’accueil, le club-house. Des tireurs discutent, des visiteurs passent. À quel moment sortir votre arme ?',
      svg: titre('La situation') + sol(300) + VOIT(20, 230, .9) + PG(340, 300, 'f-gris2') + PG(400, 300, 'f-gris2') + T(370, 165, 'L’accueil') + CIBLE(580, 300) + T(550, 335, 'Le pas de tir') + T(80, 335, 'Le parking') + MV(70, 0, .4, 2, PG(170, 300) + MAL(180, 262, .42)) + BULLE(240, 120, '?', 'a-in', d(2.8)) },
    { t: 'Quelqu’un sort son arme à l’accueil et la porte à la main. En marchant, le canon passe devant tout le monde. Et personne ne sait si elle est vide. À vous de réfléchir : comment traverser le stand sans inquiéter ni mettre en danger ?', pense: true,
      svg: titre('Le risque : l’arme à la main', 'f-rouge') + sol(300) + MV(60, 0, .4, 2.4, TIR(130, 300, { arme: true })) + PG(380, 300, 'f-gris2') + PG(450, 300, 'f-gris2') + PG(520, 300, 'f-gris2') + IN(1.8, '<path d="M262 208H500" class="s-rouge" stroke-width="4" stroke-dasharray="10 8"/>') + IN(2.4, BULLE(415, 150, '!') + BULLE(500, 150, '!')) },
    { t: 'Le bon réflexe : la mallette reste fermée pendant tout le trajet dans le stand. On traverse l’accueil, on dit bonjour, et l’arme ne sort pas.',
      svg: titre('Le bon réflexe : mallette fermée', 'f-vert') + sol(300) + PG(210, 300, 'f-gris2') + PG(270, 300, 'f-gris2') + TABLE(450, 234, 110) + CIBLE(600, 300) + MV(300, 0, .4, 3.4, PG(80, 300, 'f-acc') + MAL(92, 262, .5)) + IN(3.6, COCHE(495, 130)) },
    { t: 'C’est seulement au pas de tir que vous ouvrez la mallette. L’arme sort canon vers les cibles, vous la mettez en sécurité, puis vous la posez sur la table, avec son drapeau de sécurité. À cet endroit, le canon ne menace personne.',
      svg: titre('Au pas de tir, et pas avant', 'f-vert') + '<path d="M30 270h360" class="s-trait" stroke-width="10"/>' + CIBS(570, 170, 1.5) + G(40, 215, 1, MAL(0, -5, .9)) + MV(0, -14, .8, 1.2, G(175, 160, .85, POUV(true))) + IN(2.4, '<path d="M365 162H505m-14 -12l14 12l-14 12" class="s-acc" stroke-width="5"/>' + T(435, 130, 'Canon vers les cibles', 'an-pt-s')) + IN(3.6, T(265, 320, 'En sécurité, drapeau en place')) },
    { t: 'À retenir. Un : la mallette traverse le stand fermée. Deux : j’ouvre au pas de tir. Trois : le canon regarde toujours les cibles.',
      svg: MEMO('À mémoriser : en arrivant', [['Mallette|fermée', IC.mal], ['J’ouvre au|pas de tir', IC.table], ['Canon vers|les cibles', IC.canon]]) },
    { t: 'À vous maintenant. À votre prochaine arrivée au stand, gardez cette phrase en tête : fermée jusqu’au pas de tir.' + FIN(6), svg: AVOUS(['Fermée', 'jusqu’au', 'pas de tir'], 6) }
  ] };

  ANIMS.q4 = { titre: 'Comprendre la mise en sécurité d’une arme', scenes: [
    { t: 'Vous avez fini votre série et vous voulez poser votre arme. Autour de vous, d’autres tireurs. Comment être certain, vous et eux, qu’aucun coup ne peut partir ?',
      svg: titre('La situation') + PAS() + TIR(130, 300, { arme: true }) + PG(50, 300, 'f-gris2') + BULLE(130, 120, '?', 'a-in', d(2)) },
    { t: 'Un tireur retire son chargeur et pose l’arme. Il pense qu’elle est vide. Mais une cartouche est restée dans la chambre. À vous de réfléchir : que faut-il faire de plus ?', pense: true,
      svg: titre('Le piège : la cartouche oubliée', 'f-rouge') + G(170, 95, 1.4, PIST({ balle: true, balleCls: 'a-pu', balleSt: d(1.6), chgCls: 'a-mv a-out2', chgSt: mv(0, 70, .4, 1.2) })) + IN(1.8, T(545, 95, 'Encore une', 'an-rouge') + T(545, 119, 'cartouche !', 'an-rouge')) + DANGER(545, 190, d(2.6)) },
    { t: 'Premier geste, canon vers les cibles : retirer toutes les munitions. On enlève le chargeur, on vide la chambre ou le barillet.',
      svg: titre('Geste 1 : retirer les munitions', 'f-vert') + G(130, 95, 1.4, PIST({ balle: true, balleCls: 'a-mv a-out2', balleSt: mv(20, -60, 2, 1), chgCls: 'a-mv a-out2', chgSt: mv(0, 80, .5, 1.2) })) + IN(1.6, G(480, 200, 1.2, IC.chg)) + IN(3, G(530, 200, 1.6, CART(0, 0))) + IN(3.2, T(500, 325, 'Tout est sorti')) },
    { t: 'Deuxième geste : ouvrir le mécanisme, et le garder ouvert. Culasse ouverte, barillet basculé ou canon cassé, selon l’arme. Ainsi, elle ne peut pas tirer.',
      svg: titre('Geste 2 : ouvrir, et garder ouvert', 'f-vert') + G(210, 95, 1.4, PIST({ vide: true, culCls: 'a-mv', culSt: mv(-40, 0, .8, 1) })) + IN(1.8, '<path d="M190 82H130m12 -11l-12 11l12 11" class="s-acc" stroke-width="6"/>' + T(320, 325, 'La culasse reste ouverte')) },
    { t: 'Troisième geste : contrôler. D’abord de l’œil, on regarde dans la chambre. Puis du doigt, on sent qu’elle est vide. Deux contrôles valent mieux qu’un : l’œil peut se tromper.',
      svg: titre('Geste 3 : contrôler deux fois', 'f-vert') + G(230, 130, 1.3, POUV(false)) + IN(.8, OEIL(385, 78) + T(470, 85, 'De l’œil', 'an-pt')) + IN(2.6, MV(62, 14, 2.8, 1, DOIGT(245, 78, 38)) + T(170, 85, 'Du doigt', 'an-pt')) + IN(4.2, COCHE(570, 210)) },
    { t: 'Quatrième geste : placer le drapeau de sécurité dans la chambre. Sa couleur se voit de loin. Tout le monde sait, sans toucher l’arme, qu’elle est ouverte et vide.',
      svg: titre('Geste 4 : le drapeau de sécurité', 'f-vert') + G(200, 145, 1.3, POUV(false)) + '<g style="--dx:0px;--dy:0px;animation-name:an-pose;animation-duration:.9s;animation-delay:.8s" class="a-mv">' + G(353, 153, 1.3, DRAP(0, 0)) + '</g>' + IN(2.2, PG(560, 330, 'f-gris2') + OEIL(520, 200) + PG(80, 330, 'f-gris2') + OEIL(120, 200)) },
    { t: 'Et le petit levier de sûreté ? Il ne suffit jamais. Une pièce mécanique peut s’user, casser ou être mal mise. Ce qui protège, c’est une arme vide, ouverte et contrôlée.',
      svg: titre('Attention à la fausse sécurité', 'f-rouge') + G(60, 110, 1.2, PIST()) + '<circle cx="110" cy="158" r="7" class="f-rouge"/>' + IN(.8, '<circle cx="110" cy="158" r="24" class="s-rouge" stroke-width="4"/>' + T(170, 320, 'Un levier peut casser', 'an-rouge')) + IN(2.6, '<path d="M325 90V290" class="s-gris" stroke-width="4" stroke-dasharray="10 10"/>' + G(400, 140, .95, POUV(true)) + T(485, 320, 'Vide, ouverte, contrôlée')) },
    { t: 'Quatre gestes, toujours dans le même ordre. Un : je retire. Deux : j’ouvre. Trois : je contrôle. Quatre : je place le drapeau.',
      svg: MEMO('À mémoriser : mettre en sécurité', [['Retirer', IC.chg], ['Ouvrir', IC.ouvrir], ['Contrôler', IC.oeil], ['Drapeau', IC.drap]]) },
    { t: 'À vous maintenant. Au stand, avec votre moniteur, faites ces quatre gestes en les disant à voix haute : retirer, ouvrir, contrôler, drapeau.' + FIN(6), svg: AVOUS(['Retirer', 'Ouvrir', 'Contrôler', 'Drapeau'], 6) }
  ] };

  ANIMS.q5 = { titre: 'Comprendre le mot « approvisionnée »', scenes: [
    { t: 'Au pas de tir, le moniteur vous dit : votre arme est approvisionnée. Ce mot a un sens précis. Le comprendre, c’est savoir ce qu’il y a dans l’arme, et ce qui peut se passer.',
      svg: titre('La situation') + sol(300) + PG(120, 300, 'f-acc') + IN(.6, '<rect x="150" y="100" width="310" height="60" rx="16" class="f-carte s-trait" stroke-width="4"/>' + T(305, 138, '« Elle est approvisionnée »')) + TABLE(380, 234, 150) + G(400, 162, .5, PIST()) + BULLE(570, 130, '?', 'a-in', d(2.6)) },
    { t: 'Regardez : on garnit un chargeur, puis on le met dans l’arme. La chambre, elle, est encore vide. À vous de réfléchir : peut-on dire que cette arme est vide ?', pense: true,
      svg: titre('Que contient cette arme ?') + '<g transform="translate(200 85) scale(1.4)">' + PIST({ vide: true }) + '</g><g class="a-mv" style="--dx:0px;--dy:-90px;animation-delay:.8s;animation-duration:1.4s">' + G(248, 265, 1.4, '<path d="M2 0H28L24 64H-3Z" class="f-chg"/><rect x="-7" y="60" width="36" height="9" rx="3" class="f-metal"/><path d="M4 8h20M3 20h20M2 32h20M1 44h20" stroke="#c9962b" stroke-width="7"/>') + '</g>' + IN(2.4, T(555, 100, 'Chambre vide', 'an-pt') + T(520, 230, 'Chargeur garni', 'an-rouge')) },
    { t: 'Non, elle n’est pas vide : des munitions sont dedans. C’est cela, une arme approvisionnée. Une seule cartouche suffit, dans le chargeur, dans le magasin ou dans le barillet. Elle n’est pas forcément prête à tirer, mais elle est dangereuse.',
      svg: titre('Des munitions sont dans l’arme', 'f-vert') + G(60, 110, 1, PIST({ chgCls: 'a-pu', chgSt: d(.4) })) + T(150, 285, 'Dans le chargeur') + IN(2, '<circle cx="460" cy="175" r="68" class="f-metal s-trait" stroke-width="4"/>' + [0, 60, 120, 180, 240, 300].map(function (a, i) { var x = 460 + 40 * Math.cos(a * Math.PI / 180), y = 175 + 40 * Math.sin(a * Math.PI / 180); return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="13" class="' + (i ? 'f-carte' : 'f-laiton') + '"/>'; }).join('') + T(460, 285, 'Ou dans le barillet') + T(460, 312, '(une seule suffit)', 'an-pt-s')) },
    { t: 'Attention aux apparences. Une culasse fermée ou un chien armé ne disent pas s’il y a des munitions. De l’extérieur, ces deux armes sont identiques. Seul le contrôle le dit.',
      svg: titre('L’extérieur ne dit rien', 'f-rouge') + G(60, 100, 1, PIST()) + G(380, 100, 1, PIST()) + T(150, 275, 'Vide ?') + T(470, 275, 'Approvisionnée ?') + IN(2.2, OEIL(320, 130) + T(320, 320, 'Il faut contrôler', 'an-pt')) },
    { t: 'Pour qu’elle ne soit plus approvisionnée, on retire le chargeur et on vide le magasin, la chambre ou le barillet. Quand il n’y a plus aucune munition, l’arme est désapprovisionnée.',
      svg: titre('Le contraire : désapprovisionnée', 'f-vert') + G(130, 95, 1.3, PIST({ chgCls: 'a-mv a-out2', chgSt: mv(0, 80, .5, 1.2), culCls: 'a-mv', culSt: mv(-34, 0, 2, .8) })) + IN(1.6, G(490, 190, 1.2, IC.chg)) + IN(3, COCHE(490, 100) + T(495, 300, 'Plus rien dedans')) },
    { t: 'Trois mots à ne pas confondre. Approvisionnée : il y a des munitions dans l’arme. Chargée : une munition est dans la chambre. Désapprovisionnée : il n’y a plus aucune munition.',
      svg: MEMO('À mémoriser : trois mots', [['Approvisionnée|munitions dedans', IC.chg], ['Chargée|en chambre', IC.prete], ['Désapprovisionnée|plus rien', IC.ouvrir]], '≠') },
    { t: 'À vous maintenant. Expliquez ces trois mots à quelqu’un, avec vos propres mots : c’est le meilleur moyen de les retenir.' + FIN(6), svg: AVOUS(['Des munitions', 'dedans ?', 'Je contrôle'], 6) }
  ] };

  ANIMS.q6 = { titre: 'Comprendre ce qu’est une arme prête à tirer', scenes: [
    { t: 'L’arbitre annonce : chargez ! Le tireur a maintenant le droit d’engager une cartouche dans la chambre et d’armer le mécanisme. En quelques secondes, son arme change d’état. Que devient-elle ?',
      svg: titre('La situation') + PAS() + TIR(130, 300, { arme: true }) + IN(.6, '<rect x="225" y="75" width="190" height="56" rx="16" class="f-carte s-acc" stroke-width="4"/>' + T(320, 111, '« Chargez ! »', 'an-pt')) },
    { t: 'Le tireur prend son temps et parle à son voisin. Son doigt est déjà posé sur la queue de détente. À vous de réfléchir : que se passe-t-il s’il sursaute ?', pense: true,
      svg: titre('Le risque : le doigt trop tôt', 'f-rouge') + G(130, 85, 1.5, PIST({ balle: true })) + '<g class="a-sh" ' + d(1.6) + '>' + DOIGT(186, 178, 0) + '</g>' + IN(2.6, '<path d="M440 95l40 -26l-8 24l36 6l-36 10l10 24l-42 -20Z" class="f-jaune s-rouge" stroke-width="4"/><path d="M510 100H610" class="s-rouge" stroke-width="5" stroke-dasharray="12 8"/>') },
    { t: 'Le coup part. Une cartouche est dans la chambre, le mécanisme est armé : la moindre action sur la queue de détente suffit, voulue ou non. Voilà ce que veut dire prête à tirer.',
      svg: titre('Prête à tirer : tout est réuni') + G(190, 95, 1.4, PIST({ balle: true, balleCls: 'a-pu', balleSt: d(.4) })) + IN(.8, T(550, 100, 'Cartouche', 'an-pt') + T(550, 126, 'en chambre', 'an-pt')) + IN(2, T(105, 90, 'Mécanisme', 'an-pt') + T(105, 116, 'armé', 'an-pt')) + IN(3.4, '<circle cx="312" cy="180" r="34" class="s-rouge" stroke-width="5"/>' + T(455, 220, 'Un appui suffit', 'an-rouge')) },
    { t: 'Ne confondez pas avec une arme approvisionnée : elle contient des munitions, mais il manque encore une action avant qu’elle puisse tirer. Une culasse fermée, seule, ne dit pas non plus si l’arme est prête.',
      svg: titre('Deux états différents') + G(60, 110, 1, PIST()) + T(150, 285, 'Approvisionnée') + T(150, 312, 'il manque une action', 'an-pt-s') + IN(1.6, '<path d="M290 160h60m-14 -12l14 12l-14 12" class="s-acc" stroke-width="6"/>') + IN(2.2, G(390, 110, 1, PIST({ balle: true, balleCls: 'a-pu', balleSt: d(2.4) })) + T(480, 285, 'Prête à tirer') + T(480, 312, 'un appui suffit', 'an-pt-s')) },
    { t: 'Le bon réflexe : le doigt reste allongé le long de l’arme, loin de la queue de détente, jusqu’au moment de viser. Et le canon reste toujours dirigé vers les cibles.',
      svg: titre('Le bon réflexe : le doigt dehors', 'f-vert') + G(110, 95, 1.4, PIST()) + MV(18, -28, .8, 1, DOIGT(162, 182, 0)) + IN(2, COCHE(150, 320, .7) + T(320, 328, 'Doigt le long de l’arme')) + IN(3.2, CIBS(570, 115, 1.3) + '<path d="M400 115H510" class="s-acc" stroke-width="5" stroke-dasharray="10 8"/>') },
    { t: 'À retenir. Un : canon vers les cibles. Deux : le doigt dehors. Trois : le doigt vient sur la détente seulement quand je vise.',
      svg: MEMO('À mémoriser', [['Canon vers|les cibles', IC.canon], ['Doigt|dehors', IC.doigt], ['Je vise,|puis le doigt', IC.cible]]) },
    { t: 'À vous maintenant. À la prochaine séance, observez votre doigt entre deux coups : où est-il ?' + FIN(6), svg: AVOUS(['Le doigt', 'dehors', 'tant que je', 'ne vise pas'], 6) }
  ] };

  ANIMS.q7 = { titre: 'Comprendre la règle principale', scenes: [
    { t: 'Au club, un ami vous tend son arme pour vous la montrer. Il vous dit : ne t’inquiète pas, elle est vide. Vous lui faites confiance. Et l’arme, peut-on lui faire confiance ?',
      svg: titre('La situation') + sol(300) + TIR(190, 300) + '<g transform="translate(262 206) rotate(90) scale(.22)">' + PIST() + '</g>' + PG(440, 300, 'f-acc') + IN(.8, '<rect x="60" y="75" width="230" height="56" rx="16" class="f-carte s-trait" stroke-width="4"/>' + T(175, 111, '« Elle est vide »')) + BULLE(440, 145, '?', 'a-in', d(2.6)) },
    { t: 'Il est sincère, mais il se trompe : une cartouche est restée dans la chambre. Beaucoup d’accidents arrivent avec une arme que l’on croyait vide. À vous de réfléchir : que faire quand on vous tend une arme ?', pense: true,
      svg: titre('Le risque : « je croyais que… »', 'f-rouge') + G(190, 95, 1.4, PIST({ vide: true, balle: true, balleCls: 'a-pu', balleSt: d(1.2) })) + IN(1.6, '<circle cx="357" cy="113" r="42" class="s-rouge" stroke-width="5"/>') + DANGER(545, 200, d(2.4)) },
    { t: 'Le bon réflexe : penser qu’elle est chargée, quoi qu’on vous dise. On garde le canon vers les cibles, le doigt loin de la détente, et on vérifie soi-même, de l’œil et du doigt.',
      svg: titre('Le bon réflexe : je vérifie moi-même', 'f-vert') + G(150, 120, 1.2, PIST({ vide: true, culCls: 'a-mv', culSt: mv(-34, 0, .8, .9) })) + IN(1.8, OEIL(290, 85) + '<path d="M290 104v18" class="s-acc" stroke-width="4" stroke-dasharray="6 6"/>') + IN(2.8, CIBS(560, 140, 1.4) + '<path d="M400 140H505m-12 -10l12 10l-12 10" class="s-acc" stroke-width="5"/>') + IN(3.8, T(320, 325, 'De l’œil et du doigt')) },
    { t: 'Et si votre voisin l’a déjà contrôlée devant vous ? Contrôlez encore. Et même après, on continue à la tenir comme si elle était chargée. Ainsi, une erreur ne blesse personne.',
      svg: titre('Même vide, les mêmes gestes', 'f-vert') + sol(300) + TIR(110, 300, { cls: 'f-gris2', bras: 'bas' }) + IN(.6, COCHE(110, 155, .8)) + TIR(270, 300, { arme: true }) + IN(1.8, COCHE(270, 155, .8)) + CIBLE(580, 300) + IN(3, '<path d="M365 206H535" class="s-acc" stroke-width="4" stroke-dasharray="10 8"/>') },
    { t: 'C’est la règle principale de sécurité, celle qui explique toutes les autres. Un : je la crois chargée. Deux : canon vers les cibles, jamais vers soi ni vers quelqu’un. Trois : je vérifie moi-même.',
      svg: MEMO('À mémoriser : la règle principale', [['Je la crois|chargée', IC.prete], ['Canon vers|les cibles', IC.canon], ['Je vérifie|moi-même', IC.oeil]]) },
    { t: 'À vous maintenant. La prochaine fois qu’on vous dit « elle est vide », répondez avec le sourire : merci, je vérifie !' + FIN(6), svg: AVOUS(['« Merci,', 'je vérifie ! »'], 6) }
  ] };

  ANIMS.q8 = { titre: 'Comprendre où diriger le canon', scenes: [
    { t: 'Vous êtes au pas de tir, l’arme en main. Derrière vous, quelqu’un vous appelle. Votre premier mouvement est de vous retourner. Que devient votre arme ?',
      svg: titre('La situation') + PAS() + TIR(140, 300, { arme: true }) + PG(40, 300, 'f-gris2') + IN(.8, '<rect x="24" y="110" width="120" height="50" rx="16" class="f-carte s-trait" stroke-width="4"/>' + T(84, 143, '« Eh ! »')) },
    { t: 'Le bras suit le corps, et le canon suit le bras. En une seconde, il est passé devant tous vos voisins. À vous de réfléchir : comment répondre sans mettre personne en danger ?', pense: true,
      svg: titre('Le risque : le canon suit le corps', 'f-rouge') + sol(300) + TIR(400, 300, { arme: true, g: true }) + PG(80, 300, 'f-gris2') + PG(150, 300, 'f-gris2') + PG(220, 300, 'f-gris2') + IN(1, '<path d="M305 206L60 190V290Z" fill="#c4302b" opacity=".25"/><path d="M305 206L60 190M305 206L60 290" class="s-rouge" stroke-width="3"/>') + IN(2, BULLE(80, 150, '!') + BULLE(220, 150, '!')) + CIBLE(580, 300) },
    { t: 'Le bon réflexe : l’arme ne bouge pas. On garde le canon vers les cibles, on la met en sécurité et on la pose sur la table. Ensuite seulement, on se retourne, les mains vides.',
      svg: titre('Le bon réflexe : poser, puis se tourner', 'f-vert') + PAS() + G(228, 190, .45, POUV(true)) + TIR(130, 300, { g: true, bras: 'bas' }) + PG(40, 300, 'f-gris2') + IN(1.4, T(265, 125, '1. Je pose', 'an-pt')) + IN(3, T(112, 160, '2. Je me tourne', 'an-pt')) },
    { t: 'Et si l’arme est vide ? La règle ne change pas : jamais vers quelqu’un, ni vers soi-même, même pour plaisanter. On peut se tromper, et la personne en face, elle, ne peut pas savoir. C’est un motif d’exclusion du stand.',
      svg: titre('Même vide, même pour rire', 'f-rouge') + sol(300) + TIR(130, 300, { arme: true }) + PG(430, 300, 'f-gris2') + '<path d="M230 206H400" class="s-rouge" stroke-width="4" stroke-dasharray="10 8"/>' + IN(1.2, NON(310, 206, 52)) + IN(3, T(320, 338, 'Jamais vers soi, jamais vers quelqu’un', 'an-rouge')) },
    { t: 'À retenir. Un : le canon reste vers les cibles. Deux : je pose l’arme, en sécurité. Trois : je me retourne les mains vides.',
      svg: MEMO('À mémoriser', [['Canon vers|les cibles', IC.canon], ['Je pose,|en sécurité', IC.table], ['Je me tourne,|mains vides', IC.pers]]) },
    { t: 'À vous maintenant. Au pas de tir, imaginez une lumière qui sort du canon : elle ne doit éclairer que les cibles.' + FIN(6), svg: AVOUS(['Le canon', 'ne regarde que', 'les cibles'], 6) }
  ] };

  ANIMS.q9 = { titre: 'Comprendre où viser à vide', scenes: [
    { t: 'Vous voulez travailler votre visée sans cartouche. C’est un excellent exercice, que font aussi les champions. Mais où peut-on le faire ?',
      svg: titre('La situation') + sol(300) + TIR(200, 300, { arme: true }) + IN(1, T(460, 150, 'Arme vide', 'an-pt') + T(460, 180, 'visée, lâcher', 'an-pt')) + BULLE(330, 90, '?', 'a-in', d(2.4)) },
    { t: 'Un tireur s’exerce dans le club-house, un autre sur le parking. Leur arme est vide, mais les gens voient un canon pointé vers eux. Et s’ils avaient oublié une cartouche ? À vous de réfléchir : où le canon ne menace-t-il personne ?', pense: true,
      svg: titre('Le risque : n’importe où', 'f-rouge') + sol(300) + '<path d="M320 80V300" class="s-gris" stroke-width="4"/>' + TIR(60, 300, { arme: true }) + PG(250, 300, 'f-gris2') + T(160, 100, 'Au club-house') + IN(1.2, BULLE(250, 148, '!')) + TIR(380, 300, { arme: true }) + VOIT(490, 236, .85) + T(480, 100, 'Sur le parking') + IN(2, BULLE(545, 180, '!')) },
    { t: 'Premier bon endroit : le pas de tir, canon vers les cibles, quand il n’y a personne du côté des cibles. On regarde devant avant de commencer.',
      svg: titre('Bon endroit n° 1 : le pas de tir', 'f-vert') + PAS() + TIR(130, 300, { arme: true }) + IN(1, '<path d="M226 206H535" class="s-acc" stroke-width="4" stroke-dasharray="10 8"/>') + IN(2.2, OEIL(450, 120) + T(438, 165, 'Personne devant', 'an-pt')) + IN(3.4, COCHE(130, 130, .8)) },
    { t: 'Deuxième bon endroit : une zone prévue pour cela, bien signalée dans le stand. C’est souvent le cas en compétition. Si vous ne savez pas où elle est, demandez.',
      svg: titre('Bon endroit n° 2 : la zone prévue', 'f-vert') + sol(300) + '<rect x="150" y="110" width="400" height="190" rx="10" class="s-acc" stroke-width="6" stroke-dasharray="16 10"/>' + IN(.6, '<rect x="230" y="84" width="240" height="46" rx="8" class="f-acc"/><text x="350" y="115" text-anchor="middle" class="an-num">Visée à vide ici</text>') + TIR(220, 300, { arme: true, s: .95 }) + CIBS(505, 215, .9) + IN(2.4, PG(70, 300, 'f-gris2') + COCHE(70, 145, .8)) },
    { t: 'Quelqu’un part vers les cibles ? On arrête tout de suite : l’arme est mise en sécurité et posée. On reprend quand il n’y a plus personne devant.',
      svg: titre('Quelqu’un devant ? On arrête', 'f-rouge') + PAS() + MV(110, 0, .4, 2, PG(390, 300, 'f-gris2')) + IN(1.6, G(228, 190, .45, POUV(true))) + TIR(110, 300, { bras: 'bas' }) + IN(2.6, '<rect x="60" y="100" width="100" height="50" rx="12" class="f-rouge"/><text x="110" y="133" text-anchor="middle" class="an-num">STOP</text>') },
    { t: 'À retenir. Un : j’ai vérifié que l’arme est vide. Deux : je suis au bon endroit, canon vers les cibles ou dans la zone prévue. Trois : il n’y a personne devant.',
      svg: MEMO('À mémoriser : avant de viser à vide', [['Arme|vérifiée', IC.oeil], ['Au bon|endroit', IC.zone], ['Personne|devant', IC.canon]]) },
    { t: 'À vous maintenant. Dans votre club, où est la zone pour viser à vide ? Si vous ne savez pas, posez la question à votre prochaine séance.' + FIN(7), svg: AVOUS(['Vérifiée,', 'au bon endroit,', 'personne devant'], 7) }
  ] };

  ANIMS.q10 = { titre: 'Comprendre la pause', scenes: [
    { t: 'Votre bras fatigue. Vous voulez vous asseoir quelques minutes derrière le pas de tir. Mais votre arme est encore chargée. Que faire avant de vous éloigner ?',
      svg: titre('La situation') + PAS() + TIR(140, 300, { arme: true }) + '<path d="M30 300v-60h44v60M30 240v-44" class="s-trait" stroke-width="6"/>' + BULLE(140, 120, '?', 'a-in', d(2.4)) },
    { t: 'Vous la laissez chargée sur la table, juste deux minutes. Votre voisin la déplace pour faire de la place, ou un visiteur la prend en main. À vous de réfléchir : que peut-il arriver, et comment l’éviter ?', pense: true,
      svg: titre('Le risque : chargée et sans surveillance', 'f-rouge') + sol(300) + TABLE(200, 234, 220) + G(255, 160, .55, PIST({ balle: true, balleCls: 'a-pu', balleSt: d(.4) })) + MV(-60, 0, .8, 1.6, TIR(520, 300, { g: true, cls: 'f-gris2' })) + '<path d="M40 300v-60h44v60M40 240v-44" class="s-trait" stroke-width="6"/>' + PG(62, 262) + DANGER(310, 118, d(2.6)) },
    { t: 'Le bon réflexe : avant de quitter son poste, on met l’arme en sécurité. On retire les munitions, on ouvre la culasse, on contrôle de l’œil et du doigt, puis on place le drapeau. Cela prend moins d’une minute.',
      svg: titre('Le bon réflexe : en sécurité d’abord', 'f-vert') + G(170, 135, 1.3, PIST({ chgCls: 'a-mv a-out2', chgSt: mv(0, 80, .5, 1.2), culCls: 'a-mv', culSt: mv(-34, 0, 2, .8) })) + IN(3.2, OEIL(210, 95)) + IN(4.4, G(323, 143, 1.3, DRAP(0, 0))) + IN(5.4, COCHE(540, 180)) },
    { t: 'Ensuite, on la pose sur la table, canon vers les cibles. Le drapeau se voit de loin : tout le monde sait qu’elle est ouverte et vide. Vous pouvez vous reposer tranquille.',
      svg: titre('Posée, ouverte, visible', 'f-vert') + PAS() + G(228, 190, .45, POUV(true)) + '<path d="M50 300v-60h44v60M50 240v-44" class="s-trait" stroke-width="6"/>' + MV(-66, -38, .5, 1.6, PG(138, 300, 'f-acc')) + IN(2, '<path d="M330 198H530" class="s-acc" stroke-width="4" stroke-dasharray="10 8"/>') + IN(3, T(245, 145, 'Drapeau visible', 'an-pt')) },
    { t: 'Et si la pause est très courte, sans quitter le poste ? Vous restez maître de votre arme : elle ne vous quitte pas, et le canon reste vers les cibles.',
      svg: titre('Pause courte, à votre poste') + PAS() + TIR(150, 300, { arme: true }) + IN(1, '<path d="M246 206H535" class="s-acc" stroke-width="4" stroke-dasharray="10 8"/>') + IN(2, OEIL(150, 135) + T(150, 100, 'Je reste maître', 'an-pt')) },
    { t: 'À retenir, avant de s’éloigner. Un : je mets en sécurité. Deux : je pose, canon vers les cibles. Trois : le drapeau reste visible.',
      svg: MEMO('À mémoriser : avant la pause', [['Je mets|en sécurité', IC.ouvrir], ['Je pose, canon|vers les cibles', IC.canon], ['Drapeau|visible', IC.drap]]) },
    { t: 'À vous maintenant. Avant votre prochaine pause, regardez votre arme et demandez-vous : est-ce que tout le monde voit qu’elle est vide ?' + FIN(7), svg: AVOUS(['En sécurité', 'd’abord,', 'repos ensuite'], 7) }
  ] };

  ANIMS.q11 = { titre: 'Comprendre ce qui se passe quand on va aux cibles', scenes: [
    { t: 'Le tir s’arrête. Des tireurs avancent vers les cibles pour voir leurs résultats. Vous, vous restez au pas de tir, à côté de votre arme. Que pouvez-vous faire en les attendant ?',
      svg: titre('La situation') + PAS() + G(228, 190, .45, POUV(true)) + TIR(130, 300, { bras: 'bas' }) + MV(90, 0, .5, 2.6, PG(380, 300, 'f-gris2') + PG(430, 300, 'f-gris2')) + BULLE(130, 120, '?', 'a-in', d(3)) },
    { t: 'Vous pensez en profiter pour régler votre hausse. Mais regardez où pointe votre canon : vers les cibles, donc vers eux. À vous de réfléchir : que doivent-ils pouvoir croire, le dos tourné ?', pense: true,
      svg: titre('Le risque : ils sont devant le canon', 'f-rouge') + PAS() + TIR(130, 300, { arme: true }) + PG(440, 300, 'f-gris2') + PG(500, 300, 'f-gris2') + IN(1.2, '<path d="M226 206H535" class="s-rouge" stroke-width="5" stroke-dasharray="10 8"/>') + IN(2, BULLE(440, 150, '!') + BULLE(500, 150, '!')) },
    { t: 'Le bon réflexe commence avant. Personne ne dépasse la ligne de tir tant que toutes les armes ne sont pas en sécurité : vides, ouvertes, drapeau en place, posées.',
      svg: titre('Avant : toutes les armes en sécurité', 'f-vert') + '<path d="M40 220h560" class="s-trait" stroke-width="9"/>' + [70, 265, 460].map(function (x, i) { return IN(.6 + i * 1.2, G(x, 145, .55, POUV(true)) + COCHE(x + 50, 265, .7)); }).join('') + IN(4.4, T(320, 330, 'Ensuite seulement, on avance')) },
    { t: 'Pendant qu’ils sont devant, on ne touche plus à rien. Ni réglage, ni chargeur, ni nettoyage, ni petite vérification. On recule d’un pas, les mains loin des armes.',
      svg: titre('Pendant : on ne touche à rien', 'f-vert') + PAS() + G(228, 190, .45, POUV(true)) + IN(1, NON(262, 200, 48)) + MV(-50, 0, 1.8, 1.2, TIR(150, 300, { bras: 'bas' })) + PG(440, 300, 'f-gris2') + PG(500, 300, 'f-gris2') },
    { t: 'Après, on attend que tout le monde soit revenu derrière la ligne, et que le responsable donne le signal. Alors seulement, on reprend son arme.',
      svg: titre('Après : tout le monde est revenu', 'f-vert') + PAS() + G(228, 190, .45, POUV(true)) + MV(-330, 0, .4, 2.4, PG(400, 300, 'f-gris2')) + PG(130, 300) + IN(2.8, COCHE(460, 200) + T(460, 260, 'Personne devant', 'an-pt')) },
    { t: 'À retenir. Un, avant : toutes les armes en sécurité. Deux, pendant : on ne touche à rien. Trois, après : on attend le retour de tous.',
      svg: MEMO('À mémoriser', [['Avant :|en sécurité', IC.drap], ['Pendant :|je ne touche pas', IC.main], ['Après :|j’attends', IC.horloge]]) },
    { t: 'À vous maintenant. La prochaine fois que quelqu’un va aux cibles, reculez d’un pas : le bon réflexe viendra tout seul.' + FIN(7), svg: AVOUS(['Quelqu’un', 'devant ?', 'Je recule'], 7) }
  ] };

  ANIMS.q12 = { titre: 'Comprendre la protection des yeux', scenes: [
    { t: 'Au moment du tir, il se passe beaucoup de choses près de votre visage : des gaz, des poussières, un étui éjecté, parfois un petit éclat. Et vos yeux sont juste derrière l’arme.',
      svg: titre('La situation') + '<circle cx="130" cy="180" r="62" class="f-peau s-trait" stroke-width="5"/>' + OEIL(158, 168) + G(270, 160, 1.1, PIST({ vide: true })) + '<g class="a-mv a-out2" ' + mv(-90, -80, .8, 1.2) + '><rect x="380" y="150" width="30" height="13" rx="3" class="f-laiton"/></g>' + IN(1.6, '<path d="M300 135l-12 -16M330 130l-4 -20M262 150l-20 -10" class="s-gris" stroke-width="5"/>') + IN(2.4, T(400, 340, 'Gaz, poussières, étuis, éclats')) },
    { t: 'L’étui éjecté peut aussi venir de l’arme de votre voisin. Il est chaud, il arrive vite, et vous ne le voyez pas venir. À vous de réfléchir : dans quelles disciplines vos yeux ont-ils besoin de protection ?', pense: true,
      svg: titre('Le risque vient aussi d’à côté', 'f-rouge') + sol(300) + TIR(420, 300, { arme: true, cls: 'f-gris2' }) + TIR(150, 300, { bras: 'bas' }) + '<g class="a-mv" ' + mv(-280, 0, 1, 1.2) + '><rect x="452" y="178" width="20" height="10" rx="3" class="f-laiton s-rouge" stroke-width="2"/></g>' + DANGER(230, 130, d(2.2)) },
    { t: 'Le bon réflexe : les lunettes de protection, quelle que soit votre discipline. Elles sont vivement recommandées partout. Un œil blessé ne se répare pas toujours, alors qu’une paire de lunettes coûte peu.',
      svg: titre('Le bon réflexe : partout', 'f-vert') + '<circle cx="200" cy="190" r="80" class="f-peau s-trait" stroke-width="5"/><path d="M172 232q28 18 56 0" class="s-trait" stroke-width="5"/>' + '<g class="a-mv" style="--dx:0px;--dy:0px;animation-name:an-pose;animation-duration:.9s;animation-delay:.8s">' + LUN(200, 178, 1.3) + '</g>' + IN(2, COCHE(440, 130) + T(440, 200, 'Toutes les disciplines', 'an-pt') + T(440, 230, 'vivement recommandées')) },
    { t: 'Dans certaines disciplines, le risque est plus fort, et les lunettes deviennent obligatoires. C’est le cas des armes anciennes et du tir sportif de vitesse. Sans lunettes, on ne tire pas.',
      svg: titre('Parfois, c’est une obligation', 'f-rouge') + [['Armes', 'anciennes', 175], ['Tir sportif', 'de vitesse', 465]].map(function (c, i) { return IN(.8 + i * 1.4, '<rect x="' + (c[2] - 120) + '" y="85" width="240" height="190" rx="16" class="f-carte s-rouge" stroke-width="5"/>' + LUN(c[2], 145, 1.2) + T(c[2], 215, c[0]) + T(c[2], 245, c[1])); }).join('') + IN(3.8, T(320, 325, 'Obligatoires', 'an-rouge')) },
    { t: 'Et les oreilles ? Aux armes à feu, la protection auditive est obligatoire pendant les tirs. Casque ou bouchons : le bruit abîme l’oreille, et ce qui est perdu ne revient pas.',
      svg: titre('Ne pas oublier les oreilles') + '<circle cx="200" cy="195" r="72" class="f-peau s-trait" stroke-width="5"/>' + LUN(200, 185, 1.15) + '<g class="a-mv" style="--dx:0px;--dy:0px;animation-name:an-pose;animation-duration:.9s;animation-delay:.6s">' + CASQ(200, 175, 2) + '</g>' + IN(2, T(450, 160, 'Armes à feu :', 'an-pt') + T(450, 195, 'casque ou bouchons') + T(450, 230, 'obligatoires', 'an-rouge')) },
    { t: 'À retenir. Un : je mets mes lunettes. Deux : je connais la règle de ma discipline. Trois : je protège aussi mes oreilles aux armes à feu.',
      svg: MEMO('À mémoriser : avant de tirer', [['Mes|lunettes', IC.lun], ['La règle de|ma discipline', IC.regle], ['Mes|oreilles', IC.casq]]) },
    { t: 'À vous maintenant. Vos lunettes sont-elles dans votre sac de tir ? Si vous n’en avez pas, demandez au club.' + FIN(7), svg: AVOUS(['Mes yeux,', 'mes oreilles,', 'puis je tire'], 7) }
  ] };

  ANIMS.q13 = { titre: 'Comprendre l’incident de tir', scenes: [
    { t: 'Vous visez, vous appuyez, et rien ne se passe. Ou bien l’arme se bloque après un coup. C’est un incident de tir. Cela arrive à tout le monde, et il n’y a aucune urgence.',
      svg: titre('La situation') + PAS() + TIR(130, 300, { arme: true }) + IN(1, '<rect x="190" y="110" width="110" height="50" rx="14" class="f-carte s-trait" stroke-width="4"/>' + T(245, 143, 'clic…')) + BULLE(130, 125, '?', 'a-in', d(2.2)) },
    { t: 'Un tireur se retourne pour demander de l’aide, l’arme à la main. Un autre l’emporte à l’arrière pour la réparer. Mais la cartouche est toujours dedans, et le coup peut encore partir. À vous de réfléchir : que doit faire votre main qui tient l’arme ?', pense: true,
      svg: titre('Le risque : bouger avec l’arme', 'f-rouge') + sol(300) + CIBLE(590, 300) + LIGNE(500) + TIR(400, 300, { arme: true, g: true }) + PG(110, 300, 'f-gris2') + PG(190, 300, 'f-gris2') + IN(1.2, '<path d="M304 206H90" class="s-rouge" stroke-width="5" stroke-dasharray="10 8"/>') + IN(2, BULLE(110, 145, '!') + BULLE(190, 145, '!')) },
    { t: 'Le bon réflexe : ne pas bouger. Le canon reste vers les cibles, le doigt sort de la détente. Vous restez à votre poste, et vous levez le bras libre pour appeler un responsable.',
      svg: titre('Le bon réflexe : lever le bras libre', 'f-vert') + PAS() + TIR(130, 300, { arme: true, bras: 'tendu' }) + IN(1.6, '<path d="M124 214L104 186L110 150" class="s-acc" stroke-width="10"/><path d="M92 140l-8 -14M110 134v-16M128 140l8 -14" class="s-acc" stroke-width="4"/>') + IN(.6, '<path d="M226 206H535" class="s-acc" stroke-width="4" stroke-dasharray="10 8"/>') + IN(3, T(440, 150, 'Canon vers les cibles', 'an-pt-s')) },
    { t: 'Le responsable vous rejoint. À deux, sans quitter le poste, vous mettez l’arme en sécurité : on retire les munitions, on ouvre, on contrôle, on place le drapeau.',
      svg: titre('À votre poste, avec un responsable', 'f-vert') + PAS() + MV(60, 0, .4, 1.4, PG(20, 300, 'f-acc')) + PG(145, 300) + IN(2, G(212, 178, .55, POUV(true))) + IN(3.2, COCHE(255, 120, .9)) },
    { t: 'La remise en état se fait au même endroit, toujours canon vers les cibles ou la butte de tir. Jamais derrière le pas de tir, où il y a du monde.',
      svg: titre('Réparer : ici, pas derrière', 'f-vert') + PAS() + G(212, 178, .55, POUV(true)) + IN(.8, COCHE(255, 130, .9)) + IN(2, '<rect x="24" y="100" width="130" height="200" rx="10" class="f-carte s-gris" stroke-width="3"/>' + PG(60, 290, 'f-gris2') + PG(115, 290, 'f-gris2') + NON(88, 136, 24) + T(90, 335, 'Derrière', 'an-rouge')) },
    { t: 'À retenir. Un : canon vers les cibles. Deux : je lève le bras libre. Trois : tout se règle à mon poste.',
      svg: MEMO('À mémoriser : en cas d’incident', [['Canon vers|les cibles', IC.canon], ['Bras libre|levé', IC.leve], ['Tout se règle|à mon poste', IC.table]]) },
    { t: 'À vous maintenant. Au stand, entraînez-vous une fois à ce geste : arme vers les cibles, bras libre levé.' + FIN(7), svg: AVOUS(['Canon devant,', 'bras levé,', 'je reste là'], 7) }
  ] };

  ANIMS.q14 = { titre: 'Comprendre le rangement d’une arme de catégorie B', scenes: [
    { t: 'De retour chez vous, vous rangez votre pistolet. C’est une arme de catégorie B, soumise à autorisation. Il va rester là plusieurs jours, parfois sans personne à la maison. Où le mettre ?',
      svg: titre('La situation') + sol(300) + MAISON(420, 300) + MV(150, 0, .4, 2.4, PG(120, 300) + MAL(132, 262, .5)) + BULLE(300, 130, '?', 'a-in', d(2.8)) },
    { t: 'Dans une mallette fermée à clé, en haut d’une armoire ? Un cambrioleur ne perd pas de temps avec la serrure : il emporte la mallette entière. Et un enfant finit toujours par trouver une cachette. À vous de réfléchir : que faut-il pour résister ?', pense: true,
      svg: titre('Le risque : la mallette s’emporte', 'f-rouge') + sol(300) + '<path d="M60 130h180" class="s-trait" stroke-width="7"/>' + MV(430, 160, 1.2, 1.8, MAL(100, 85, .75)) + ENFANT(150, 300) + VOLEUR(505, 300) + DANGER(330, 125, d(3)) },
    { t: 'Le bon réflexe : d’abord mettre l’arme en sécurité. Puis l’enfermer dans un meuble fait pour résister : un coffre-fort, une armoire forte, ou une pièce forte.',
      svg: titre('Le bon réflexe : du solide', 'f-vert') + sol(290) + COFFRE(50, 170, .8) + T(100, 325, 'Coffre-fort') + IN(1.6, '<rect x="265" y="100" width="110" height="190" rx="6" class="f-metal s-trait" stroke-width="4"/><path d="M320 100V290M308 190v20M332 190v20" class="s-clair"/>' + T(320, 325, 'Armoire forte')) + IN(3, '<rect x="460" y="85" width="150" height="205" rx="4" class="f-carte s-trait" stroke-width="7"/><rect x="500" y="140" width="70" height="150" class="f-metal"/><circle cx="558" cy="215" r="6" class="f-carte"/>' + T(535, 325, 'Pièce forte')) },
    { t: 'Et les munitions ? Pour cette catégorie, elles doivent aussi être sous clé, avec les éléments de l’arme : dans un coffre-fort, une armoire forte ou une pièce forte. Cela peut être le même.',
      svg: titre('Les munitions aussi, sous clé', 'f-vert') + COFFRE(210, 75, 1.65, '<path d="M12 80h106" class="s-clair" stroke-width="4"/><g transform="translate(30 30) scale(.4)">' + POUV(true) + '</g>') + MV(-200, 0, 1, 1.6, BOITE(480, 248, .9)) + IN(3.2, COCHE(520, 150) + T(520, 220, 'Tout est enfermé', 'an-pt-s')) },
    { t: 'Dernier point : un coffre ne protège que s’il est fermé, et si la clé ou le code ne traîne pas. Ne les laissez pas à la portée des autres.',
      svg: titre('La clé ne traîne pas') + sol(300) + COFFRE(80, 140, 1.05) + G(300, 200, 2, CLE(0, 0)) + IN(1.2, NON(332, 200, 60) + T(332, 325, 'Pas sur la porte', 'an-rouge')) + IN(2.8, PG(530, 300, 'f-acc') + G(550, 262, 1, CLE(0, 0)) + COCHE(530, 145, .8)) },
    { t: 'À retenir. Un : je mets l’arme en sécurité. Deux : je l’enferme dans du solide. Trois : les munitions aussi sont sous clé.',
      svg: MEMO('À mémoriser : catégorie B', [['En|sécurité', IC.drap], ['Enfermée|dans du solide', IC.coffre], ['Munitions|sous clé aussi', IC.boite]]) },
    { t: 'À vous maintenant. Regardez votre rangement avec les yeux d’un cambrioleur : pourrait-il tout emporter en une minute ?' + FIN(7), svg: AVOUS(['Du solide,', 'fermé,', 'munitions aussi'], 7) }
  ] };

  ANIMS.q15 = { titre: 'Comprendre le rangement d’une arme de catégorie C', scenes: [
    { t: 'Votre carabine est une arme de catégorie C, soumise à déclaration. À la maison, la loi vous laisse plusieurs solutions pour la conserver. Mais toutes ont le même but. Lequel ?',
      svg: titre('La situation') + '<path d="M60 230h520" class="s-trait" stroke-width="8"/>' + G(120, 140, 1.2, CARA()) + BULLE(320, 100, '?', 'a-in', d(2.4)) },
    { t: 'Le but : que personne ne puisse la prendre et s’en servir. Une mallette fermée à clé s’emporte en quelques secondes, avec l’arme dedans. À vous de réfléchir : quelles solutions empêchent vraiment de l’utiliser ou de l’emporter ?', pense: true,
      svg: titre('Le risque : prise et utilisable', 'f-rouge') + sol(300) + MV(150, 0, 1, 2.2, VOLEUR(270, 300) + '<rect x="130" y="232" width="190" height="44" rx="8" class="f-acc s-trait" stroke-width="4"/>') + ENFANT(80, 300) + DANGER(540, 170, d(2.6)) },
    { t: 'Première solution : l’enfermer dans un coffre-fort ou une armoire forte. Personne n’y touche, personne ne l’emporte.',
      svg: titre('Solution 1 : enfermer', 'f-vert') + sol(310) + '<rect x="230" y="75" width="180" height="235" rx="8" class="f-metal s-trait" stroke-width="5"/><rect x="244" y="89" width="152" height="207" rx="4" class="f-chg"/>' + IN(.8, '<g transform="translate(300 292) rotate(-90) scale(.58)">' + CARA() + '</g>') + IN(2.4, G(490, 190, 1.4, VERROU(0, 0)) + T(490, 260, 'Fermé à clé', 'an-pt')) },
    { t: 'Deuxième solution : retirer une pièce essentielle, par exemple la culasse. Sans elle, la carabine ne peut plus tirer. La pièce est rangée à part, là où personne ne peut la prendre librement.',
      svg: titre('Solution 2 : retirer une pièce', 'f-vert') + G(50, 120, 1.1, CARA({ sans: true })) + MV(270, 100, .8, 1.8, CULA(165, 122, 1)) + IN(2.6, '<rect x="410" y="196" width="130" height="80" rx="10" class="s-acc" stroke-width="5" stroke-dasharray="12 8"/>' + T(475, 310, 'Rangée à part', 'an-pt')) + IN(3.6, T(210, 235, 'Ne peut plus tirer')) },
    { t: 'Troisième solution : un dispositif qui empêche de l’emporter. Par exemple, un câble ou une barre, fixé solidement et fermé à clé. On ne peut pas partir avec.',
      svg: titre('Solution 3 : attacher', 'f-vert') + '<rect x="60" y="80" width="26" height="230" class="f-gris"/>' + G(130, 150, 1.15, CARA()) + IN(.8, '<path d="M86 230C150 300 230 290 268 206C276 180 262 186 262 200C240 270 170 270 86 210" class="s-acier" stroke-width="7"/><circle cx="86" cy="220" r="14" class="f-metal s-trait" stroke-width="3"/>') + IN(2, G(250, 275, 1, VERROU(0, 0)) + T(420, 300, 'Fixé et fermé à clé', 'an-pt')) },
    { t: 'Dans tous les cas, les munitions sont rangées à part, sans accès libre. Et comme toujours, l’arme est mise en sécurité avant d’être rangée.',
      svg: titre('Et les munitions ?') + G(40, 130, .8, CARA()) + T(170, 230, 'L’arme') + '<path d="M340 90V280" class="s-gris" stroke-width="4" stroke-dasharray="10 10"/>' + IN(1.2, '<rect x="400" y="100" width="190" height="130" rx="10" class="f-chg s-trait" stroke-width="4"/>' + BOITE(450, 165, 1) + G(575, 215, .9, VERROU(0, 0)) + T(495, 270, 'À part, sous clé')) },
    { t: 'Trois solutions, un seul but : que personne ne puisse la prendre et s’en servir. Un : enfermer. Deux : retirer une pièce. Trois : attacher.',
      svg: MEMO('À mémoriser : catégorie C', [['Enfermer', IC.coffre], ['Retirer|une pièce', IC.cula], ['Attacher', IC.attache]], 'ou') },
    { t: 'À vous maintenant. Quelle solution convient le mieux chez vous ? Et où rangerez-vous les munitions ?' + FIN(7), svg: AVOUS(['Enfermer', 'ou retirer', 'ou attacher'], 7) }
  ] };

  /* ---------- technique (questions 16 à 20) : organes de visée vus par le tireur ---------- */
  function FLOU(c) { return '<g filter="url(#an-flou)">' + c + '</g>'; }
  var FDEF = '<filter id="an-flou" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>';
  /* carton de cible, visuel noir au centre */
  function VISU(x, y, s, plus) { return G(x, y, s, '<rect x="-95" y="-95" width="190" height="212" rx="4" fill="#f6f1df" stroke="#8b95a3" stroke-width="3"/><circle r="70" stroke="#8b95a3" stroke-width="2"/><circle r="44" fill="#1b2430"/><circle r="14" stroke="#f6f1df" stroke-width="2"/>' + (plus || '')); }
  function CRAN() { return '<path d="M-95 0H-26V38H26V0H95V72H-95Z" fill="#2b313a" stroke="#8b95a3" stroke-width="2"/>'; }
  function GUID(c) { return '<rect x="-14" y="0" width="28" height="60" fill="' + (c || '#2b313a') + '" stroke="#8b95a3" stroke-width="2"/>'; }
  function MIRE(x, y, s) { return G(x, y, s, GUID() + CRAN()); }
  function IMP(l) { return l.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="#c4302b" stroke="#fff" stroke-width="2"/>'; }).join(''); }
  /* pistolet avec ses organes de visée (hausse à l'arrière, guidon à l'avant) */
  function PVIS(o) { return '<rect x="8" y="-12" width="16" height="13" class="f-acc"/><rect x="180" y="-12" width="9" height="13" class="f-orange"/>' + PIST(o); }
  /* jauge de pression du doigt : n barres, l'une après l'autre à partir de t0, toutes les p secondes */
  function JAUGE(x, y, n, t0, p, cls) { var o = ''; for (var i = 0; i < n; i++) o += IN(t0 + i * p, '<rect x="' + (x + i * 24) + '" y="' + (y - 12 - i * 9) + '" width="18" height="' + (12 + i * 9) + '" rx="3" class="' + (cls || 'f-acc') + '"/>'); return o + '<path d="M' + (x - 6) + ' ' + (y + 4) + 'h' + (n * 24 + 6) + '" class="s-trait" stroke-width="4"/>'; }
  function FLECHE(x, y, l, c) { var g = l > 0 ? -1 : 1; return '<path d="M' + x + ' ' + y + 'h' + l + 'm' + (g * 13) + ' -11l' + (-g * 13) + ' 11l' + (g * 13) + ' 11" class="' + (c || 's-acc') + '" stroke-width="6"/>'; }
  IC.index = G(-40, -22, .4, PIST()) + G(-24, 5, .5, DOIGT(0, 0, 0)); IC.jauge = '<g transform="translate(-46 26)">' + [0, 1, 2, 3].map(function (i) { return '<rect x="' + (i * 24) + '" y="' + (-14 - i * 12) + '" width="18" height="' + (14 + i * 12) + '" rx="3" class="f-acc"/>'; }).join('') + '</g>';
  IC.mire = MIRE(0, -14, .42); IC.cranm = G(0, -14, .42, CRAN()); IC.guidon = G(0, -26, .8, GUID('#f26a1b')); IC.visu = VISU(0, 0, .32); IC.flou = FLOU(VISU(0, 0, .38)); IC.group = VISU(2, 0, .36, IMP([[-60, -8], [-48, 12], [-66, 14]])); IC.sens = '<rect x="-34" y="-30" width="68" height="16" class="f-metal"/>' + FLECHE(-34, 4, 66) + IMP([[-22, 26], [0, 26], [22, 26]]);
  IC.tenue = TIR(-14, 42, { s: .55, arme: true });

  ANIMS.q16 = { titre: 'Comprendre le lâcher', scenes: [
    { t: 'Vous êtes en position, votre respiration est calme, votre visée est prise. Il ne reste qu’une action, celle d’un seul doigt : l’index. Que doit-il faire ?',
      svg: titre('La situation') + VISU(470, 150, .9) + MIRE(470, 212, .9) + G(50, 130, 1.15, PIST()) + IN(1.4, DOIGT(95, 204, 0)) + BULLE(330, 100, '?', 'a-in', d(2.8)) },
    { t: 'Première façon : dès que la visée semble bonne, un appui brusque. Deuxième façon : une pression qui augmente doucement. À vous de réfléchir : laquelle laisse l’arme immobile ?', pense: true,
      svg: titre('Deux façons d’appuyer') + '<path d="M320 80V290" class="s-gris" stroke-width="4" stroke-dasharray="10 10"/>' + '<g class="a-sh" ' + d(.8) + '>' + G(60, 95, .9, PIST()) + '</g>' + IN(1, '<rect x="120" y="222" width="26" height="60" rx="3" class="f-rouge"/><path d="M80 286h110" class="s-trait" stroke-width="4"/>') + T(235, 262, 'D’un coup', 'an-pt-s') + G(380, 95, .9, PIST()) + JAUGE(362, 282, 6, 2.4, .5) + T(568, 262, 'Peu à peu', 'an-pt-s') },
    { t: 'Le bon geste : l’index se pose sur la queue de détente et appuie droit vers l’arrière. La pression augmente régulièrement, sans s’arrêter, jusqu’au départ du coup. Vous savez que le coup va partir, sans décider de l’instant.',
      svg: titre('Le bon geste : progressif, jusqu’au bout', 'f-vert') + G(60, 95, 1.4, PIST()) + DOIGT(112, 186, 0) + IN(.8, FLECHE(320, 245, -90)) + IN(1, T(285, 278, 'Droit vers l’arrière', 'an-pt-s')) + JAUGE(420, 260, 7, 1.4, .8) + IN(7.2, T(505, 100, 'Le coup part') + COCHE(505, 145, .8)) },
    { t: 'Attention au mot. Dans la vie courante, lâcher veut dire ouvrir la main. En tir, c’est l’inverse : la main continue de tenir l’arme, sans rien changer. Seul l’index travaille.',
      svg: titre('Un mot qui trompe') + '<path d="M320 80V290" class="s-gris" stroke-width="4" stroke-dasharray="10 10"/>' + MV(0, 60, .8, 1, G(70, 90, .85, PIST())) + IN(1.8, NON(155, 195, 66) + T(155, 320, 'Ouvrir la main', 'an-rouge')) + IN(3, G(385, 105, 1, PIST()) + DOIGT(422, 170, 0) + T(480, 320, 'Seul l’index agit')) },
    { t: 'Et quand le coup est parti ? On ne bouge pas tout de suite. On garde la visée et la position quelques instants. C’est la tenue : elle évite de bouger trop tôt, et vous aide à deviner où est votre impact.',
      svg: titre('Après le départ : la tenue', 'f-vert') + PAS() + TIR(130, 300, { arme: true }) + IN(.6, '<path d="M226 206H535" class="s-acc" stroke-width="4" stroke-dasharray="10 8"/>') + IN(1.6, G(440, 130, .9, IC.horloge) + T(440, 185, 'Je garde ma visée', 'an-pt-s')) },
    { t: 'À retenir. Un : je pose l’index. Deux : j’augmente la pression, jusqu’au départ du coup. Trois : je tiens ma visée encore un instant.',
      svg: MEMO('À mémoriser : le lâcher', [['Je pose|l’index', IC.index], ['Je presse|peu à peu', IC.jauge], ['Je tiens|ma visée', IC.tenue]]) },
    { t: 'À vous maintenant. Sur vos prochains tirs, pensez seulement à cette phrase : j’appuie, j’appuie, j’appuie, jusqu’au départ du coup.' + FIN(44), svg: AVOUS(['J’appuie,', 'j’appuie,', 'j’appuie…'], 44) }
  ] };

  ANIMS.q17 = { titre: 'Comprendre les effets d’un mauvais lâcher', scenes: [
    { t: 'Votre visée était bien prise, vous en êtes sûr. Pourtant, l’impact est loin de l’endroit visé. Que s’est-il passé entre la visée et le départ du coup ?',
      svg: titre('La situation') + VISU(180, 180, 1) + T(180, 335, 'Ce que je visais') + FLECHE(300, 190, 40) + VISU(470, 180, 1, IN(1.2, IMP([[-66, 62]]))) + T(470, 335, 'Mon impact') + BULLE(320, 105, '?', 'a-in', d(2.6)) },
    { t: 'Regardez au ralenti. Le doigt appuie d’un coup sec, et toute la main se crispe avec lui. À vous de réfléchir : que fait l’arme juste avant que le projectile sorte du canon ?', pense: true,
      svg: titre('Le coup de doigt', 'f-rouge') + '<g class="a-tg" style="--r:9deg;animation-delay:.8s;transform-origin:170px 220px">' + G(110, 110, 1.3, PIST()) + DOIGT(158, 194, 0) + '</g>' + IN(1.4, '<path d="M385 100q30 34 6 74m-12 -10l12 10l8 -15" class="s-rouge" stroke-width="5"/>') + VISU(550, 170, .7) },
    { t: 'L’arme a bougé au moment du départ. La visée n’est plus celle que vous aviez prise, et le point visé est manqué. À dix mètres, un tout petit mouvement au bout du canon donne plusieurs centimètres d’écart en cible.',
      svg: titre('L’arme bouge, l’impact s’éloigne', 'f-rouge') + G(30, 150, .7, PIST()) + '<path d="M172 162H470" class="s-gris" stroke-width="4" stroke-dasharray="10 8"/>' + IN(1, '<path d="M172 162L470 245" class="s-rouge" stroke-width="4"/>') + VISU(530, 162, .62) + IN(1.6, '<circle cx="480" cy="248" r="8" class="f-rouge"/>') + IN(2.4, T(145, 290, 'Petit mouvement ici') + T(490, 300, 'Grand écart là-bas', 'an-rouge')) },
    { t: 'Ce n’est pas une panne. L’arme n’est pas enrayée : elle a très bien fonctionné, le coup est parti. C’est votre geste qui est à travailler, et c’est une bonne nouvelle : un geste, ça s’apprend.',
      svg: titre('L’arme n’y est pour rien') + G(70, 120, 1, PIST()) + IN(.8, COCHE(165, 95, .8) + T(165, 285, 'L’arme fonctionne')) + '<path d="M320 90V290" class="s-gris" stroke-width="4" stroke-dasharray="10 10"/>' + IN(2.2, DOIGT(430, 170, 0) + '<circle cx="468" cy="170" r="62" class="s-acc" stroke-width="5"/>' + T(468, 285, 'Le geste se travaille', 'an-pt')) },
    { t: 'Le bon réflexe : une pression régulière de l’index, le reste de la main ne change pas. L’arme reste stable, ou ne bouge pas davantage. L’impact arrive là où vous visiez.',
      svg: titre('Le bon réflexe : presser sans bouger', 'f-vert') + G(40, 120, 1.05, PIST()) + DOIGT(79, 188, 0) + JAUGE(275, 260, 6, .6, .6) + VISU(535, 175, .85, IN(4.6, IMP([[-8, 6], [10, -6], [2, 16]]))) + IN(5.4, COCHE(535, 312, .8)) },
    { t: 'Pour progresser, un exercice simple : le tir à sec, arme vide et vérifiée, au pas de tir ou dans la zone prévue. Regardez votre guidon au moment du départ : s’il ne bouge pas, votre lâcher est bon.',
      svg: titre('L’exercice : le tir à sec', 'f-vert') + VISU(200, 163, .98) + MIRE(200, 229, .98) + IN(1.4, OEIL(500, 165) + FLECHE(410, 245, -85) + T(500, 240, 'Le guidon', 'an-pt') + T(500, 267, 'bouge-t-il ?', 'an-pt')) },
    { t: 'À retenir. Un : je presse peu à peu. Deux : ma main reste tranquille, donc l’arme aussi. Trois : je regarde mon guidon jusqu’au bout.',
      svg: MEMO('À mémoriser', [['Pression|progressive', IC.jauge], ['L’arme|reste stable', IC.canon], ['Je regarde|le guidon', IC.mire]]) },
    { t: 'À vous maintenant. Au prochain tir manqué, ne changez pas tout de suite vos réglages : demandez-vous d’abord comment était votre lâcher.' + FIN(44), svg: AVOUS(['L’arme', 'ne bouge pas,', 'seul l’index', 'travaille'], 44) }
  ] };

  ANIMS.q18 = { titre: 'Comprendre l’alignement de la visée', scenes: [
    { t: 'Vous levez votre arme vers la cible. Pour que le projectile arrive où vous voulez, plusieurs éléments doivent se trouver sur la même ligne. Lesquels ?',
      svg: titre('La situation') + PAS() + TIR(130, 300, { arme: true }) + BULLE(330, 130, '?', 'a-in', d(1.8)) },
    { t: 'Regardez ces deux visées. À gauche, le guidon n’est pas au milieu du cran. À droite, il est centré, mais il dépasse. À vous de réfléchir : si un seul élément sort de la ligne, que devient le tir ?', pense: true,
      svg: titre('Un seul décalage suffit', 'f-rouge') + VISU(165, 150, .9) + G(165, 216, .9, '<g transform="translate(-10 0)">' + GUID() + '</g>' + CRAN()) + VISU(475, 150, .9) + G(475, 216, .9, '<g transform="translate(0 -16)">' + GUID() + '</g>' + CRAN()) + IN(1.2, '<circle cx="156" cy="225" r="38" class="s-rouge" stroke-width="5"/>') + IN(2.4, '<circle cx="475" cy="215" r="38" class="s-rouge" stroke-width="5"/>') },
    { t: 'Suivons la ligne, de l’arrière vers l’avant. D’abord votre œil. Puis le cran de mire, à l’arrière de l’arme. Puis le guidon, au bout du canon. Enfin la cible. Quatre éléments, une seule ligne.',
      svg: titre('Une seule ligne', 'f-vert') + OEIL(60, 159) + G(170, 175, 1.1, PVIS()) + VISU(580, 159, .48) + IN(.8, T(60, 120, 'L’œil', 'an-pt')) + IN(2.4, T(180, 135, 'Cran de mire', 'an-pt')) + IN(4, T(385, 135, 'Guidon', 'an-pt')) + IN(5.6, T(580, 240, 'La cible', 'an-pt')) + IN(6.6, '<path d="M94 162H530" class="s-rouge" stroke-width="3" stroke-dasharray="8 6"/>') },
    { t: 'Voici ce que vous voyez au pistolet. Le guidon est au milieu du cran, avec autant de lumière à gauche qu’à droite. Son sommet est à la même hauteur que les bords du cran.',
      svg: titre('Au pistolet : ce que vous voyez', 'f-vert') + VISU(180, 165, .98) + MIRE(180, 231, .98) + IN(1, T(465, 160, 'Même lumière', 'an-pt') + T(465, 186, 'à gauche et à droite', 'an-pt-s')) + IN(3.6, T(465, 240, 'Même hauteur', 'an-pt')) },
    { t: 'Où placer cet ensemble sur la cible ? Il y a deux méthodes. La marge de blanc : on vise sous le visuel, en laissant un peu de blanc. Ou bien point visé, point touché : le sommet du guidon se place là où l’on veut l’impact. Dans les deux cas, la hausse est réglée pour que l’impact arrive au centre.',
      svg: titre('Au pistolet : deux méthodes', 'f-vert') + '<path d="M320 80V300" class="s-gris" stroke-width="4" stroke-dasharray="10 10"/>' +
        IN(.3, VISU(165, 150, .85) + MIRE(165, 205, .85).replace(/#2b313a/g, '#5f6b7c') + T(165, 305, 'Marge de blanc', 'an-pt')) +
        IN(6, VISU(475, 150, .85) + MIRE(475, 150, .85).replace(/#2b313a/g, '#5f6b7c') + '<rect x="395" y="205" width="160" height="45" fill="#5f6b7c"/>' + T(475, 305, 'Point visé,', 'an-pt') + T(475, 332, 'point touché', 'an-pt')) +
        IN(12, IMP([[165, 150], [475, 150]])) },
    { t: 'À la carabine, le principe est le même avec des ronds. À travers l’œilleton, le guidon à trou apparaît centré, et le visuel est centré dans le guidon. Des cercles bien réguliers, les uns dans les autres.',
      svg: titre('À la carabine : des ronds centrés', 'f-vert') + '<circle cx="200" cy="195" r="112" fill="#2b313a"/><circle cx="200" cy="195" r="92" fill="#f6f1df"/>' + IN(.8, '<circle cx="200" cy="195" r="66" stroke="#2b313a" stroke-width="9"/>') + IN(1.8, '<circle cx="200" cy="195" r="42" stroke="#2b313a" stroke-width="9"/>') + IN(2.8, '<circle cx="200" cy="195" r="22" fill="#1b2430"/>') + IN(.8, T(465, 140, 'L’œilleton', 'an-pt')) + IN(1.8, T(465, 195, 'Le guidon à trou', 'an-pt')) + IN(2.8, T(465, 250, 'Le visuel', 'an-pt')) },
    { t: 'De l’arrière vers l’avant : l’œil, le cran de mire, le guidon, la cible. Si un seul manque, la visée n’est pas prise.',
      svg: MEMO('À mémoriser : quatre éléments', [['L’œil', IC.oeil], ['Le cran|de mire', IC.cranm], ['Le guidon', IC.guidon], ['La cible', IC.visu]]) },
    { t: 'À vous maintenant. À la prochaine visée, nommez les quatre éléments dans l’ordre avant d’appuyer.' + FIN(40), svg: AVOUS(['Œil,', 'cran de mire,', 'guidon,', 'cible'], 40) }
  ] };

  ANIMS.q19 = { titre: 'Comprendre ce qu’il faut voir net', scenes: [
    { t: 'Faites l’essai : tendez le bras, levez le pouce, et regardez-le. Le mur derrière devient flou. Regardez le mur : c’est le pouce qui devient flou. L’œil ne voit net qu’à une seule distance à la fois.',
      svg: FDEF + titre('L’essai du pouce') + FLOU('<rect x="60" y="90" width="210" height="190" class="f-gris"/><path d="M60 140h210M60 190h210M60 240h210M130 90v50M200 140v50M130 190v50M200 240v40" class="s-clair" stroke-width="3"/>') + '<g transform="translate(165 330) rotate(-90) scale(1.5)">' + DOIGT(0, 0, 0) + '</g>' + IN(2.6, '<rect x="370" y="90" width="210" height="190" class="f-gris"/><path d="M370 140h210M370 190h210M370 240h210M440 90v50M510 140v50M440 190v50M510 240v40" class="s-clair" stroke-width="3"/>' + FLOU('<g transform="translate(475 330) rotate(-90) scale(1.5)">' + DOIGT(0, 0, 0) + '</g>')) },
    { t: 'Au tir, c’est pareil : les organes de visée sont tout près, la cible est loin. Ici, le tireur regarde la cible. Elle est nette, mais son guidon est flou. À vous de réfléchir : que risque-t-il de ne pas remarquer ?', pense: true,
      svg: FDEF + titre('La tentation : regarder la cible', 'f-rouge') + VISU(320, 163, .98) + FLOU(G(320, 229, .98, '<g transform="translate(-8 0)">' + GUID() + '</g>' + CRAN())) + IN(2.4, '<circle cx="312" cy="246" r="42" class="s-rouge" stroke-width="5"/>') },
    { t: 'Son guidon n’est plus au milieu du cran, et il ne le voit pas. Or un tout petit décalage ici donne un grand écart en cible. C’est donc là que l’œil est le plus utile.',
      svg: FDEF + titre('Petit décalage, grand écart', 'f-rouge') + G(165, 160, 1.3, '<g transform="translate(-8 0)">' + GUID() + '</g>' + CRAN()) + T(165, 290, 'Un petit décalage') + IN(1.4, FLECHE(310, 190, 50, 's-rouge')) + IN(2, VISU(490, 175, .95, IMP([[-78, 10]])) + T(490, 318, 'Un grand écart', 'an-rouge')) },
    { t: 'Le bon réflexe : regarder net le guidon dans le cran de mire. Le visuel paraît alors un peu flou. C’est normal, et cela suffit pour bien se placer.',
      svg: FDEF + titre('Le bon réflexe : le guidon net', 'f-vert') + FLOU(VISU(230, 163, .98)) + MIRE(230, 229, .98) + IN(1.2, FLECHE(420, 262, -85) + T(505, 271, 'Net', 'an-mot')) + IN(3, FLECHE(420, 140, -85, 's-gris') + T(520, 147, 'Un peu flou')) },
    { t: 'Pendant la visée, le regard est souvent attiré par la cible. Ce n’est pas grave : dès que vous le remarquez, ramenez-le sur le guidon, et gardez-le là jusqu’après le départ du coup.',
      svg: FDEF + titre('Le regard revient au guidon', 'f-vert') + FLOU(VISU(480, 175, .8)) + MIRE(230, 170, .95) + MV(-250, 0, 1, 1.6, OEIL(480, 95)) + IN(2.8, '<path d="M230 118v38" class="s-acc" stroke-width="5" stroke-dasharray="7 6"/>' + T(230, 285, 'Je reviens ici', 'an-pt')) },
    { t: 'À retenir. Un : je regarde net le guidon dans le cran de mire. Deux : j’accepte un visuel un peu flou. Trois : si mon regard s’échappe, je le ramène.',
      svg: FDEF + MEMO('À mémoriser', [['Guidon|net', IC.mire], ['Visuel|un peu flou', IC.flou], ['Mon regard|revient', IC.oeil]]) },
    { t: 'À vous maintenant. Juste après chaque départ, demandez-vous : qu’est-ce que je voyais net ?' + FIN(41), svg: AVOUS(['Le guidon', 'net,', 'la cible', 'un peu floue'], 41) }
  ] };

  ANIMS.q20 = { titre: 'Comprendre le réglage de la hausse', scenes: [
    { t: 'Vos impacts sont bien groupés, mais tous à gauche. Votre geste est régulier : c’est le réglage de l’arme qu’il faut corriger. Pour cela, on déplace la hausse, à l’arrière de l’arme.',
      svg: titre('La situation') + VISU(170, 175, 1.05, IMP([[-66, -8], [-54, 10], [-72, 14], [-58, -22]])) + G(350, 150, 1.2, PVIS()) + IN(1.6, '<circle cx="369" cy="142" r="24" class="s-acc" stroke-width="5"/>' + T(400, 105, 'La hausse', 'an-pt')) },
    { t: 'Vous voulez envoyer vos impacts plus à droite. La molette tourne dans les deux sens. À vous de réfléchir : dans quel sens la hausse doit-elle aller, et pourquoi ?', pense: true,
      svg: titre('Dans quel sens ?') + G(320, 150, 1.4, CRAN()) + IN(.8, FLECHE(160, 185, -90)) + IN(.8, FLECHE(480, 185, 90)) + IN(1.6, BULLE(110, 125, '?') + BULLE(530, 125, '?')) },
    { t: 'Regardons d’en haut. On déplace la hausse vers la droite. Pour remettre le guidon au milieu du cran, le tireur tourne un peu l’arme. Résultat : le canon regarde plus à droite.',
      svg: titre('Vu d’en haut : l’arme pivote') + '<path d="M60 215H560" class="s-gris" stroke-width="3" stroke-dasharray="10 8"/>' + T(110, 170, 'Hausse', 'an-pt') + T(400, 170, 'Guidon', 'an-pt') + '<g class="a-tour" style="--r:7deg;animation-delay:2.6s;transform-origin:110px 215px"><rect x="80" y="196" width="340" height="38" rx="8" class="f-metal"/><rect x="396" y="211" width="20" height="8" class="f-orange"/>' + MV(0, 13, .8, 1, '<path d="M100 192h16v16h-9v14h9v16h-16Z" class="f-acc"/>') + '</g>' + IN(3.8, T(520, 330, 'Plus à droite', 'an-pt') + '<path d="M520 232v66m-11 -13l11 13l11 -13" class="s-acc" stroke-width="6"/>') },
    { t: 'La règle est donc simple : les impacts suivent la hausse. On la déplace du côté où l’on veut envoyer ses impacts. C’est vrai aussi en hauteur : hausse vers le haut, impacts plus hauts.',
      svg: titre('La règle : le même sens', 'f-vert') + MV(36, 0, .6, 1.2, G(150, 160, 1, CRAN())) + IN(.4, FLECHE(110, 275, 100) + T(165, 315, 'La hausse')) + VISU(470, 170, 1, MV(62, 0, 2.2, 1.4, IMP([[-66, -8], [-54, 10], [-72, 14], [-58, -22]]))) + IN(2.2, FLECHE(420, 303, 100) + T(470, 340, 'Les impacts')) },
    { t: 'La bonne méthode : tirer quelques coups, repérer le milieu du groupement, puis tourner la molette du nombre de clics nécessaire. Comptez souvent quatre ou cinq clics pour une zone, selon le constructeur. Puis retirez quelques coups pour vérifier.',
      svg: titre('La méthode, pas à pas', 'f-vert') + VISU(110, 170, .85, IMP([[-66, -8], [-54, 10], [-72, 14], [-58, -22]]) + IN(1.4, '<circle cx="-62" cy="-2" r="26" stroke="#c4302b" stroke-width="4"/>')) + T(110, 290, 'Je groupe') + IN(3, FLECHE(205, 170, 35) + '<circle cx="320" cy="170" r="52" class="f-metal s-trait" stroke-width="4"/><path d="M320 126v14M351 139l-10 10M364 170h-14M289 139l10 10M276 170h14" class="s-clair" stroke-width="4"/><path d="M296 200a36 36 0 1 1 46 0" class="s-acc" stroke-width="5"/>' + T(320, 290, 'Clic, clic…')) + IN(5.4, FLECHE(395, 170, 35) + VISU(535, 170, .85, IMP([[-8, -8], [6, 10], [-12, 12], [4, -20]])) + T(535, 290, 'Je vérifie')) },
    { t: 'À retenir. Un : je fais un groupement. Deux : je repère son milieu. Trois : je déplace la hausse du côté où je veux envoyer mes impacts.',
      svg: MEMO('À mémoriser : régler la hausse', [['Je|groupe', IC.group], ['Je repère|le milieu', IC.oeil], ['Même sens|que l’impact', IC.sens]]) },
    { t: 'À vous maintenant. Avant de toucher à la molette, dites à voix haute où vous voulez envoyer vos impacts : la hausse ira du même côté.' + FIN(42), svg: AVOUS(['Les impacts', 'suivent', 'la hausse'], 42) }
  ] };

  /* ---------- styles ---------- */
  var css =
    '.anv{margin-top:.7rem;border:1px solid var(--line,#d0d4da);border-radius:12px;background:var(--card,#fff);padding:.6rem;max-width:720px}' +
    '.anv-sc{position:relative}.anv svg{display:block;width:100%;height:auto;background:var(--bg,#e9ecf0);border-radius:8px}' +
    '.anv-pense{position:absolute;left:0;right:0;bottom:0;margin:0;padding:.55rem .8rem;background:rgba(255,214,0,.95);color:#1b2430;font-weight:700;border-radius:0 0 8px 8px;display:flex;align-items:center;gap:.7rem}' +
    '.anv-pense[hidden]{display:none}.anv-pense i{flex:1;height:8px;border-radius:4px;background:rgba(27,36,48,.2);overflow:hidden}' +
    '.anv-pense i b{display:block;height:100%;width:100%;background:#1b2430;transform-origin:left;animation:an-temps var(--t,7s) linear forwards}@keyframes an-temps{from{transform:scaleX(1)}to{transform:scaleX(0)}}' +
    '.anv-sub{min-height:4.4em;margin:.6rem .2rem .4rem;font-size:1.02rem;line-height:1.45}' +
    '.anv-bar{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem}' +
    '.anv-bar button{min-height:44px;padding:.4rem .9rem;border:2px solid var(--acc);border-radius:8px;background:transparent;color:var(--acc);font:inherit;font-weight:700;cursor:pointer}' +
    '.anv-bar button:hover,.anv-bar button:focus-visible{background:var(--acc);color:var(--mts-btn-texte,#fff)}' +
    '.anv-bar button[aria-pressed="false"]{border-style:dashed}' +
    '.anv-pts{display:flex;gap:.35rem;margin-left:auto}.anv-pts span{width:12px;height:12px;border-radius:50%;border:2px solid var(--acc)}.anv-pts span.on{background:var(--acc)}' +
    '.f-metal{fill:#3b4350}.f-metal2{fill:#2b313a}.f-chg{fill:#555f6e}.f-laiton{fill:#c9962b}.f-plomb{fill:#7d828a}' +
    '.f-carte{fill:var(--card,#fff)}.f-acc{fill:var(--acc,#0369a1)}.f-trait{fill:var(--txt,#1b2430)}.f-gris{fill:#9aa3af}.f-gris2{fill:#8b95a3}' +
    '.f-orange{fill:#f26a1b}.f-peau{fill:#e8b88f}.f-bois{fill:#9a6236}.f-ciel{fill:#a9d8f0}.s-orange{stroke:#f26a1b;stroke-linecap:round}.s-gris2{stroke:#8b95a3;stroke-linecap:round;stroke-linejoin:round}.s-acier{stroke:#7d828a;stroke-linecap:round}' +
    '.f-metal:not(.s-trait),.f-metal2:not(.s-trait){stroke:#8b95a3;stroke-width:1.5}' +
    '.f-rouge{fill:#c4302b}.f-vert{fill:#2e7d32}.f-jaune{fill:#ffd23f}.f-bleu{fill:#1d4ed8}.f-voleur{fill:#4a2b2b}' +
    '.s-trait{stroke:var(--txt,#1b2430);stroke-linecap:round;stroke-linejoin:round}.s-gris{stroke:var(--mut,#5a6676)}.s-clair{stroke:#8b95a3;stroke-width:2}' +
    '.s-acc{stroke:var(--acc,#0369a1);stroke-linecap:round;stroke-linejoin:round}' +
    '.s-vert{stroke:#2e7d32;stroke-linecap:round;stroke-linejoin:round}' +
    '.s-rouge{stroke:#c4302b;stroke-linecap:round}' +
    '.an-txt{font:700 22px Luciole,system-ui,sans-serif;fill:var(--txt,#1b2430)}.an-pt{fill:var(--acc,#0369a1)}.an-pt-s{font-size:17px;fill:var(--acc,#0369a1)}.an-rouge{fill:#c4302b;font-size:18px}' +
    '.an-tit{font:700 20px Luciole,system-ui,sans-serif;fill:#fff}.an-big{font:700 30px Luciole,system-ui,sans-serif;fill:var(--txt,#1b2430)}' +
    '.an-num{font:700 22px Luciole,system-ui,sans-serif;fill:#fff}.an-mot{font-size:30px;fill:var(--acc,#0369a1)}' +
    '.an-post{font:700 17px Luciole,system-ui,sans-serif;fill:#1b2430}.an-post2{font-size:23px}.an-qcm{font:700 40px Luciole,system-ui,sans-serif;fill:#fff}' +
    /* mouvements : seulement dans la scène jouée */
    '.anv .sc{display:none}.anv .sc.on{display:inline}' +
    '.sc.on .a-in{opacity:0;animation:an-in .6s forwards}@keyframes an-in{to{opacity:1}}' +
    '.sc.on .a-mv{animation-name:an-mv;animation-timing-function:ease-in-out;animation-fill-mode:both}@keyframes an-mv{to{transform:translate(var(--dx),var(--dy))}}' +
    '.sc.on .a-out2{animation-name:an-mv-out}@keyframes an-mv-out{to{transform:translate(var(--dx),var(--dy));opacity:0}}' +
    '.sc.on .a-tour{animation:an-tourne 1.2s ease-in-out both}@keyframes an-tourne{to{transform:rotate(var(--r))}}' +
    '@keyframes an-pose{from{transform:translateY(-70px);opacity:0}to{transform:none;opacity:1}}' +
    '.sc.on .a-sh{animation:an-sh .25s 6 ease-in-out}@keyframes an-sh{0%,100%{transform:none}25%{transform:translate(-3px,-4px)}75%{transform:translate(3px,2px)}}' +
    '.sc.on .a-pu{animation:an-pu .9s infinite alternate}@keyframes an-pu{to{opacity:.35}}' +
    '.sc.on .a-tg{animation:an-tg 1.2s ease-in-out 2 alternate}@keyframes an-tg{to{transform:rotate(var(--r))}}' +
    '@media (prefers-reduced-motion:reduce){.anv .sc.on *{animation:none!important}.anv .sc.on .a-in{opacity:1}.anv .sc.on .a-mv{transform:translate(var(--dx),var(--dy))}.anv .sc.on .a-out2{opacity:0}.anv .sc.on .a-tour{transform:rotate(var(--r))}.anv-pense i b{animation:none}}' +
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

  var PENSE = 7; /* secondes laissées pour réfléchir */
  var actif = null;

  /* ---------- barre de progression des animations (charte ergonomique du guide) : n étapes ; renvoie regler(étape, avancement de 0 à 1) ---------- */
  function barre(el, n, nom, dire) {
    if (!document.getElementById('mts-pg-css')) { var st = document.createElement('style'); st.id = 'mts-pg-css'; st.textContent = '.mts-pg{position:relative;box-sizing:border-box;width:100%;height:12px;border:1px solid #7b8794;border-radius:99px;overflow:hidden;background:rgba(123,135,148,.18)}.mts-pg i{display:block;height:100%;width:0;background:var(--acc,#12938a)}.mts-pg::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent calc(100% - 1px),#7b8794 0) 0 0/calc(100%/var(--n)) 100%}@media print{.mts-pg{display:none}}'; document.head.appendChild(st); }
    el.classList.add('mts-pg'); el.setAttribute('role', 'progressbar'); el.setAttribute('aria-label', nom); el.setAttribute('aria-valuemin', 0); el.innerHTML = '<i></i>'; var vu = -1;
    function regler(k, f) { el.firstChild.style.width = (100 * Math.min(1, (k + f) / n)).toFixed(2) + '%'; if (k !== vu) { vu = k; el.setAttribute('aria-valuenow', k + 1); el.setAttribute('aria-valuetext', dire(k + 1, n)); } }
    regler.etapes = function (m) { n = m; vu = -1; el.style.setProperty('--n', n); el.setAttribute('aria-valuemax', n); }; regler.etapes(n); return regler;
  }

  function lecteur(cont, A) {
    var n = A.scenes.length, i = 0, joue = false, voix = !!synth, minuteur = null, jeton = 0;
    cont.innerHTML =
      '<div class="anv"><div class="anv-sc"><svg viewBox="0 0 640 360" role="img" aria-label="' + A.titre + '" fill="none">' +
      A.scenes.map(function (s, k) { return '<g class="sc" data-i="' + k + '">' + s.svg + '</g>'; }).join('') + '</svg>' +
      '<p class="anv-pense" hidden role="status">🤔 À vous de réfléchir…<i><b></b></i></p></div>' +
      '<p class="anv-sub" aria-live="polite"></p>' +
      '<div class="anv-pg"></div><div class="anv-bar"><button type="button" class="anv-jouer">⏸ Pause</button><button type="button" class="anv-prec" aria-label="Image précédente">◀</button><button type="button" class="anv-suiv" aria-label="Image suivante">▶</button>' +
      '<button type="button" class="anv-voix" aria-pressed="' + voix + '"' + (synth ? '' : ' hidden') + '>🔊 Voix</button>' +
      '<span class="anv-pts" aria-hidden="true">' + A.scenes.map(function () { return '<span></span>'; }).join('') + '</span></div></div>';
    var sc = cont.querySelectorAll('.sc'), sub = cont.querySelector('.anv-sub'), pts = cont.querySelectorAll('.anv-pts span'),
      bJ = cont.querySelector('.anv-jouer'), bV = cont.querySelector('.anv-voix'), pe = cont.querySelector('.anv-pense'),
      G = barre(cont.querySelector('.anv-pg'), n, 'Avancement de l’animation', function (k, m) { return 'Image ' + k + ' sur ' + m; });
    cont.querySelector('.anv-pg').style.margin = '.5rem 0';
    /* la barre avance au rythme de la lecture, temps de réflexion compris */
    function defile(k, t) { var mon = jeton, t0 = performance.now(), d = Math.max(5000, t.length * 66) + (A.scenes[k].pense ? PENSE * 1000 : 1200); (function f(x) { if (mon !== jeton || !joue) return; var a = Math.min(1, Math.max(0, x - t0) / d); G(k, a); if (a < 1) requestAnimationFrame(f); })(t0); }

    function stopTout() { jeton++; clearTimeout(minuteur); if (synth) synth.cancel(); pe.hidden = true; }
    function suivant() { if (i < n - 1) montre(i + 1, true); else { joue = false; maj(); G(n - 1, 1); } }
    function apres(mon) {
      if (mon !== jeton || !joue) return;
      if (A.scenes[i].pense) {
        var b = pe.querySelector('b'), nb = b.cloneNode(); nb.style.setProperty('--t', PENSE + 's'); b.parentNode.replaceChild(nb, b);
        pe.hidden = false;
        minuteur = setTimeout(function () { if (mon === jeton) { pe.hidden = true; suivant(); } }, PENSE * 1000);
      } else minuteur = setTimeout(suivant, 1200);
    }
    function montre(k, lire) {
      stopTout(); i = k;
      sc.forEach(function (g) { g.classList.remove('on'); });
      var g = sc[k]; void g.getBoundingClientRect(); g.classList.add('on');
      pts.forEach(function (p, j) { p.classList.toggle('on', j === k); });
      sub.textContent = A.scenes[k].t;
      joue = lire; maj();
      if (!lire) { G(k, 0); return; }
      var t = A.scenes[k].t, mon = jeton; defile(k, t);
      if (voix && synth) {
        var u = new SpeechSynthesisUtterance(t), v = voixFr();
        if (v) u.voice = v; u.lang = v ? v.lang : 'fr-FR'; u.rate = 0.95;
        u.onend = function () { apres(mon); };
        u.onerror = function () { minuteur = setTimeout(function () { apres(mon); }, Math.max(4500, t.length * 60)); };
        synth.speak(u);
      } else minuteur = setTimeout(function () { apres(mon); }, Math.max(5000, t.length * 62));
    }
    function maj() { bJ.textContent = joue ? '⏸ Pause' : (i === n - 1 ? '↻ Revoir' : '▶ Lecture'); }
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
    var A = ANIMS[b.getAttribute('data-anim')], lib = b.textContent;
    if (!A) { b.hidden = true; return; }
    var cont = b.closest('.rv').querySelector('.rv-anim-vue'), L = null;
    b.addEventListener('click', function () {
      if (b.getAttribute('aria-expanded') === 'true') {
        if (L) L.stop(); cont.hidden = true; cont.innerHTML = ''; L = null; actif = null;
        b.setAttribute('aria-expanded', 'false'); b.textContent = lib; return;
      }
      if (actif && actif.b !== b) actif.b.click();
      cont.hidden = false; L = lecteur(cont, A); actif = { b: b };
      b.setAttribute('aria-expanded', 'true'); b.textContent = 'Fermer l’animation';
    });
  });
})();
