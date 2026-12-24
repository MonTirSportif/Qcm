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
  function titre(t, cls) { return '<g><rect x="16" y="14" width="' + Math.round(t.length * 11.5 + 30) + '" height="40" rx="20" class="' + (cls || 'f-acc') + '"/><text x="31" y="41" class="an-tit">' + t + '</text></g>'; }
  function sol(y) { return '<line x1="10" y1="' + y + '" x2="630" y2="' + y + '" class="s-gris" stroke-width="4"/>'; }

  /* pistolet semi-automatique (≈ 196 × 130), canon à droite */
  function PIST(o) {
    o = o || {};
    return '<g>' +
      '<g class="' + (o.culCls || '') + '" ' + (o.culSt || '') + '><rect x="0" y="0" width="196" height="32" rx="5" class="f-metal"/><path d="M120 6h60M120 12h60" class="s-clair"/></g>' +
      '<path d="M18 32H176V48H104C100 48 98 50 98 54V56H70L64 128H22L32 48C28 44 22 40 18 32Z" class="f-metal2"/>' +
      '<path d="M70 50C68 80 110 80 112 50" class="s-trait" stroke-width="6"/><path d="M86 52C90 60 88 66 82 70" class="s-trait" stroke-width="5"/>' +
      (o.vide ? '' : '<g class="' + (o.chgCls || '') + '" ' + (o.chgSt || '') + '><path d="M36 62H62L58 126H31Z" class="f-chg"/><rect x="27" y="122" width="36" height="9" rx="3" class="f-metal"/></g>') +
      (o.balle ? '<g class="' + (o.balleCls || '') + '" ' + (o.balleSt || '') + '><rect x="150" y="9" width="30" height="14" rx="3" class="f-laiton s-rouge" stroke-width="3"/></g>' : '') +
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
    '.anv-bar button:hover,.anv-bar button:focus-visible{background:var(--acc);color:#fff}' +
    '.anv-bar button[aria-pressed="false"]{border-style:dashed}' +
    '.anv-pts{display:flex;gap:.35rem;margin-left:auto}.anv-pts span{width:12px;height:12px;border-radius:50%;border:2px solid var(--acc)}.anv-pts span.on{background:var(--acc)}' +
    '.f-metal{fill:#3b4350}.f-metal2{fill:#2b313a}.f-chg{fill:#555f6e}.f-laiton{fill:#c9962b}.f-plomb{fill:#7d828a}' +
    '.f-carte{fill:var(--card,#fff)}.f-acc{fill:var(--acc,#0369a1)}.f-trait{fill:var(--txt,#1b2430)}.f-gris{fill:#9aa3af}.f-gris2{fill:#8b95a3}' +
    '.f-rouge{fill:#c4302b}.f-vert{fill:#2e7d32}.f-jaune{fill:#ffd23f}.f-bleu{fill:#1d4ed8}.f-voleur{fill:#4a2b2b}' +
    '.s-trait{stroke:var(--txt,#1b2430);stroke-linecap:round;stroke-linejoin:round}.s-gris{stroke:var(--mut,#5a6676)}.s-clair{stroke:#8b95a3;stroke-width:2}' +
    '.s-acc{stroke:var(--acc,#0369a1);stroke-linecap:round;stroke-linejoin:round}' +
    '.s-vert{stroke:#2e7d32;stroke-linecap:round;stroke-linejoin:round}' +
    '.s-rouge{stroke:#c4302b;stroke-linecap:round}' +
    '.an-txt{font:700 22px Luciole,system-ui,sans-serif;fill:var(--txt,#1b2430)}.an-pt{fill:var(--acc,#0369a1)}.an-pt-s{font-size:17px;fill:var(--acc,#0369a1)}.an-rouge{fill:#c4302b;font-size:18px}' +
    '.an-tit{font:700 20px Luciole,system-ui,sans-serif;fill:#fff}.an-big{font:700 30px Luciole,system-ui,sans-serif;fill:var(--txt,#1b2430)}' +
    '.an-num{font:700 22px Luciole,system-ui,sans-serif;fill:#fff}.an-mot{font-size:30px;fill:var(--acc,#0369a1)}' +
    '.an-post{font:700 17px Luciole,system-ui,sans-serif;fill:#1b2430}.an-qcm{font:700 40px Luciole,system-ui,sans-serif;fill:#fff}' +
    /* mouvements : seulement dans la scène jouée */
    '.anv .sc{display:none}.anv .sc.on{display:inline}' +
    '.sc.on .a-in{opacity:0;animation:an-in .6s forwards}@keyframes an-in{to{opacity:1}}' +
    '.sc.on .a-mv{animation-name:an-mv;animation-timing-function:ease-in-out;animation-fill-mode:both}@keyframes an-mv{to{transform:translate(var(--dx),var(--dy))}}' +
    '.sc.on .a-out2{animation-name:an-mv-out}@keyframes an-mv-out{to{transform:translate(var(--dx),var(--dy));opacity:0}}' +
    '@keyframes an-pose{from{transform:translateY(-70px);opacity:0}to{transform:none;opacity:1}}' +
    '.sc.on .a-sh{animation:an-sh .25s 6 ease-in-out}@keyframes an-sh{0%,100%{transform:none}25%{transform:translate(-3px,-4px)}75%{transform:translate(3px,2px)}}' +
    '.sc.on .a-pu{animation:an-pu .9s infinite alternate}@keyframes an-pu{to{opacity:.35}}' +
    '.sc.on .a-tg{animation:an-tg 1.2s ease-in-out 2 alternate}@keyframes an-tg{to{transform:rotate(var(--r))}}' +
    '@media (prefers-reduced-motion:reduce){.anv .sc.on *{animation:none!important}.anv .sc.on .a-in{opacity:1}.anv .sc.on .a-mv{transform:translate(var(--dx),var(--dy))}.anv .sc.on .a-out2{opacity:0}.anv-pense i b{animation:none}}' +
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
