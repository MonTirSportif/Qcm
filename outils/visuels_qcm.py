"""Fabrique img/visuels-qcm.svg : le visuel affiché à droite de chaque question de qcm-fftir.html.
    python3 outils/visuels_qcm.py      (puis python3 outils/qcm_fftir.py, qui l'appelle déjà)
Règle : le visuel montre la SITUATION ou le VOCABULAIRE de la question, jamais la réponse.
Quand il représente des propositions, il les montre toutes, à égalité (« ? » partout, ni coche ni croix).
Un symbole par question (v1 à v20), 320 × 210. Couleurs : variables de la charte, valables en clair et en sombre.
VISUELS : numéro → (légende, description pour les lecteurs d'écran, dessin)."""
import os, re

ST = {'f-metal': 'fill:#5f6b7a', 'f-metal2': 'fill:#465160', 'f-chg': 'fill:#7b8796', 'f-laiton': 'fill:#c9962b',
      'f-plomb': 'fill:#8a9099', 'f-carte': 'fill:var(--card,#fff)', 'f-acc': 'fill:var(--acc,#0369a1)',
      'f-trait': 'fill:var(--txt,#1b2430)', 'f-gris': 'fill:#9aa3af', 'f-gris2': 'fill:#8b95a3', 'f-jaune': 'fill:#ffd23f',
      'f-bois': 'fill:#a9733f', 'f-noir': 'fill:#1b2430', 'f-non': 'fill:none', 'f-blanc': 'fill:#fff',
      's-trait': 'stroke:var(--txt,#1b2430);stroke-linecap:round;stroke-linejoin:round',
      's-gris': 'stroke:#8b95a3;stroke-linecap:round;stroke-linejoin:round', 's-clair': 'stroke:#b8c0ca;stroke-width:2',
      's-acc': 'stroke:var(--acc,#0369a1);stroke-linecap:round;stroke-linejoin:round',
      's-jaune': 'stroke:#ffd23f;stroke-linecap:round;stroke-linejoin:round',
      's-bois': 'stroke:#a9733f;stroke-linecap:round', 's-metal': 'stroke:#5f6b7a;stroke-linecap:round;stroke-linejoin:round',
      't': 'font:700 15px Luciole,Inter,system-ui,sans-serif;fill:var(--txt,#1b2430)',
      't-acc': 'font:700 15px Luciole,Inter,system-ui,sans-serif;fill:var(--acc,#0369a1)',
      't-q': 'font:700 24px Luciole,Inter,system-ui,sans-serif;fill:var(--acc,#0369a1)',
      't-n': 'font:700 22px Luciole,Inter,system-ui,sans-serif;fill:#1b2430'}


def styles(s):
    def f(m):
        c = m.group(1).split()
        x = ';'.join(ST[k] for k in c)
        if any(k.startswith('s-') for k in c) and not any(k.startswith('f-') for k in c):
            x += ';fill:none'
        return 'style="%s"' % x
    return re.sub(r'class="([^"]+)"', f, s)


def G(x, y, s, c, extra=''):
    return '<g transform="translate(%s %s) scale(%s)%s">%s</g>' % (x, y, s, extra, c)


def T(x, y, t, c='t', a='middle'):
    return '<text x="%s" y="%s" text-anchor="%s" class="%s">%s</text>' % (x, y, a, c, t)


def Q(x, y, r=17):
    return '<circle cx="%s" cy="%s" r="%s" class="f-carte s-acc" stroke-width="3"/>' % (x, y, r) + T(x, y + 8, '?', 't-q')


def L(x1, y1, x2, y2, c='s-gris', w=3, d=''):
    return '<path d="M%s %sL%s %s" class="%s" stroke-width="%s"%s/>' % (x1, y1, x2, y2, c, w, ' stroke-dasharray="%s"' % d if d else '')


def FL(x1, y1, x2, y2, w=4):
    """Flèche horizontale."""
    k = 8 if x2 > x1 else -8
    return '<path d="M%s %sH%sM%s %sL%s %sL%s %s" class="s-acc" stroke-width="%s"/>' % (x1, y1, x2, x2 - k, y1 - 8, x2, y1, x2 - k, y1 + 8, w)


SOL = lambda y=186: L(10, y, 310, y, w=4)


def PIST(balle=''):
    """Pistolet semi-automatique (196 × 130), canon à droite."""
    return ('<rect x="0" y="0" width="196" height="32" rx="5" class="f-metal"/><path d="M8 7v18M16 7v18M24 7v18" class="s-clair"/>'
            '<path d="M18 32H176V48H104C100 48 98 50 98 54V56H70L64 128H22L32 48C28 44 22 40 18 32Z" class="f-metal2"/>'
            '<path d="M70 50C68 80 110 80 112 50" class="s-metal" stroke-width="6"/><path d="M86 52C90 60 88 66 82 70" class="s-metal" stroke-width="5"/>'
            '<path d="M36 62H62L58 126H31Z" class="f-chg"/><rect x="27" y="122" width="36" height="9" rx="3" class="f-metal"/>' + balle)


def CART(x, y, s=1.0):
    return G(x, y, s, '<rect x="0" y="6" width="12" height="28" rx="2" class="f-laiton"/><path d="M0 8Q6 -10 12 8Z" class="f-plomb"/>')


def CIBLE(x, y, r=26, pied=True, c=''):
    p = L(x, y + r, x, 186, 's-trait', 4) if pied else ''
    return p + '<circle cx="%s" cy="%s" r="%s" class="f-blanc s-trait" stroke-width="3"/><circle cx="%s" cy="%s" r="%s" class="f-noir"/>' % (x, y, r, x, y, round(r * .55, 1)) + c


def PERS(x, y, s=1.0, c='f-trait'):
    return G(x, y, s, '<circle cx="0" cy="-74" r="14" class="%s"/><path d="M-18 -52a6 6 0 0 1 6 -5h24a6 6 0 0 1 6 5l-5 34h-26Z" class="%s"/><path d="M-7 -20l-3 20M7 -20l3 20" class="s-%s" stroke-width="9"/>'
             % (c, c, 'gris' if c == 'f-gris2' else 'trait'))


def TIREUR(x, y, s=1.0, bras=True):
    """Tireur debout, de profil, bras tendu vers la droite."""
    a = (G(42, -80, .2, PIST()) + '<path d="M4 -62H50" class="s-trait" stroke-width="9"/>') if bras else ''
    return G(x, y, s, '<circle cx="2" cy="-90" r="14" class="f-trait"/><path d="M-12 -72h22l-2 44h-20Z" class="f-trait"/><path d="M-6 -30l-6 30M4 -30l7 30" class="s-trait" stroke-width="10"/>' + a)


def MAL(x, y, s=1.0):
    return G(x, y, s, '<path d="M44 0v-12h32v12" class="s-trait" stroke-width="6"/><rect x="0" y="0" width="120" height="64" rx="9" class="f-acc s-trait" stroke-width="4"/><path d="M2 24h116" class="s-trait" stroke-width="3"/><rect x="24" y="18" width="14" height="12" rx="2" class="f-carte"/><rect x="82" y="18" width="14" height="12" rx="2" class="f-carte"/>')


def TABLE(x, y, w=100, h=None):
    h = 186 - y if h is None else h
    return '<rect x="%s" y="%s" width="%s" height="7" rx="2" class="f-bois"/>' % (x, y, w) + ''.join(L(k, y + 7, k, y + h - 2, 's-bois', 5) for k in (x + 10, x + w - 10))


def MAISON(x, y, w, h, toit):
    return '<path d="M%s %sv-%sl%s -%sl%s %sv%sZ" class="f-carte s-trait" stroke-width="4"/>' % (x, y, h, w / 2, toit, w / 2, toit, h)


def OEIL(x, y, s=1.0):
    return G(x, y, s, '<path d="M-30 0Q0 -30 30 0Q0 30 -30 0Z" class="f-carte s-trait" stroke-width="4"/><circle r="11" class="f-acc"/><circle r="4.5" class="f-noir"/>')


def CRAN(x, y, s=1.0):
    return G(x, y, s, '<path d="M-34 -16H-11V6H11V-16H34V22H-34Z" class="f-metal"/>')


def GUIDON(x, y, s=1.0):
    return G(x, y, s, '<path d="M-7 -16H7V14H20V22H-20V14H-7Z" class="f-metal2"/>')


def REP(x, y, px, py, t, a='middle', dy=-6):
    """Repère de vocabulaire : étiquette reliée à une pièce."""
    return L(x, y, px, py, 's-acc', 2) + '<circle cx="%s" cy="%s" r="5" class="f-carte s-acc" stroke-width="3"/>' % (px, py) + T(x, y + dy, t, 't-acc', a)


def VOIT(x, y, s):
    return G(x, y, s, '<path d="M0 56v-26l22 -6l18 -22h62l26 26h20v28Z" class="f-acc"/><path d="M46 8h20v18h-34ZM72 8h26l18 18h-44Z" class="f-carte"/><circle cx="28" cy="57" r="13" class="f-trait"/><circle cx="120" cy="57" r="13" class="f-trait"/>')


def CARAB():
    """Carabine (200 × 44), canon à droite."""
    return ('<path d="M0 14L58 10H120V22H74L62 28H52L46 24L4 42Z" class="f-bois"/><rect x="58" y="5" width="142" height="7" rx="3" class="f-metal2"/>'
            '<rect x="58" y="4" width="42" height="11" rx="2" class="f-metal"/><path d="M62 24C62 38 82 38 82 24" class="s-metal" stroke-width="3"/><path d="M194 5v-6" class="s-metal" stroke-width="4"/>')


def ETIQ(x, y, t):
    return '<rect x="%s" y="%s" width="104" height="26" rx="13" class="f-carte s-acc" stroke-width="2.5"/>' % (x - 52, y - 18) + T(x, y, t, 't-acc')


P95 = G(66, 62, .95, PIST())
VISUELS = {
 1: ("Du domicile au stand", "Une voiture roule entre une maison et un stand de tir.",
     SOL() + MAISON(14, 186, 70, 56, 34) + '<rect x="40" y="152" width="18" height="34" class="f-acc"/>' + CIBLE(278, 118, 24) + L(96, 198, 240, 198, w=3, d='10 9') + VOIT(108, 126, .8) + Q(168, 84)),
 2: ("L’arme et les munitions", "Une mallette et une boîte de cartouches, avec un point d’interrogation entre les deux.",
     SOL() + MAL(24, 112, 1.1) + Q(188, 84) + '<path d="M212 140h84v46h-84z" class="f-carte s-trait" stroke-width="4"/>' + ''.join(CART(220 + i * 15, 116, .95) for i in range(5)) + '<path d="M212 142h84v44h-84z" class="f-acc s-trait" stroke-width="4"/>' + ''),
 3: ("L’arrivée au stand", "Un tireur arrive devant l’entrée du stand, sa mallette à la main.",
     SOL() + '<path d="M150 186V74H300V186Z" class="f-carte s-trait" stroke-width="4"/><rect x="166" y="86" width="118" height="26" rx="4" class="f-acc"/>'
     '<text x="225" y="105" text-anchor="middle" style="font:700 14px Luciole,Inter,system-ui,sans-serif;fill:var(--card,#fff)">STAND DE TIR</text><rect x="204" y="128" width="42" height="58" class="f-gris"/><circle cx="238" cy="158" r="3" class="f-noir"/>'
     + PERS(70, 184, 1.05) + MAL(80, 142, .42) + Q(70, 58)),
 4: ("Les mots à connaître", "Un pistolet avec le nom de trois pièces : la culasse, la chambre et le chargeur.",
     P95 + '<rect x="176" y="70" width="34" height="14" rx="3" class="f-carte s-clair"/>' + REP(84, 32, 100, 70, 'Culasse') + REP(214, 32, 193, 77, 'Chambre') + REP(196, 172, 110, 160, 'Chargeur', 'start', 5)),
 5: ("Approvisionnée : de quoi parle-t-on ?", "Un pistolet avec trois repères : les munitions, la culasse et le chien.",
     P95 + '<path d="M66 70l-12 -8l-5 6l12 14Z" class="f-metal2"/>' + REP(48, 36, 56, 66, 'Chien') + REP(190, 36, 170, 74, 'Culasse') + REP(196, 172, 110, 150, 'Munitions', 'start', 5)),
 6: ("Prête à tirer : de quoi parle-t-on ?", "Un pistolet avec trois repères : les munitions, la culasse et la queue de détente.",
     P95 + REP(130, 36, 130, 74, 'Culasse') + L(148, 120, 180, 140, 's-acc', 2) + REP(148, 120, 148, 120, '') + T(174, 158, 'Queue de détente', 't-acc', 'start') + REP(154, 186, 110, 160, '') + T(160, 193, 'Munitions', 't-acc', 'start')),
 7: ("Une arme posée devant vous", "Un pistolet posé sur une table et une bulle : chargée ?",
     SOL() + TABLE(50, 142, 220) + G(84, 84, .5, PIST(), ' translate(0 -14)') + '<path d="M196 62l-14 22l30 -14Z" class="f-carte s-acc" stroke-width="3"/><rect x="156" y="22" width="126" height="46" rx="23" class="f-carte s-acc" stroke-width="3"/><path d="M192 66l14 0l-8 6Z" class="f-carte"/>' + T(219, 51, 'Chargée ?', 't-acc')),
 8: ("Dans quelle direction ?", "Un tireur entre une personne et une cible, avec une flèche et un point d’interrogation de chaque côté.",
     SOL() + PERS(44, 184, 1.1, 'f-gris2') + CIBLE(276, 112, 28) + PERS(160, 184, 1.1) + FL(132, 130, 84, 130) + FL(188, 130, 236, 130) + Q(108, 98) + Q(212, 98)),
 9: ("Quatre endroits, une question", "Quatre vignettes : une personne, une salle, les cibles, l’extérieur, avec un point d’interrogation au milieu.",
     ''.join('<rect x="%s" y="%s" width="142" height="90" rx="10" class="f-carte s-gris" stroke-width="2"/>' % p for p in ((12, 10), (166, 10), (12, 110), (166, 110)))
     + PERS(83, 74, .66, 'f-gris2') + '<path d="M218 72V20H256V72" class="s-trait" stroke-width="4"/><path d="M218 20l24 6v50l-24 -4Z" class="f-acc"/><circle cx="236" cy="50" r="2.5" class="f-carte"/>'
     + CIBLE(48, 146, 16, False) + CIBLE(83, 146, 16, False) + CIBLE(118, 146, 16, False)
     + '<path d="M222 176v-16" class="s-bois" stroke-width="7"/><circle cx="222" cy="142" r="19" class="f-gris2"/><circle cx="276" cy="132" r="9" class="f-jaune"/>' + L(192, 177, 282, 177)
     + T(83, 91, 'Une personne') + T(237, 91, 'Un lieu prévu') + T(83, 191, 'Les cibles') + T(237, 194, 'Dehors') + Q(160, 105, 20)),
 10: ("La pause", "Un tireur assis derrière le pas de tir ; son arme est sur la table, les cibles sont au fond.",
     SOL() + CIBLE(286, 100, 20) + TABLE(136, 130, 104) + G(170, 106, .3, PIST(), ' translate(0 -50)') + '<path d="M38 104V186M38 150H82V186" class="s-bois" stroke-width="6"/>'
     '<circle cx="62" cy="78" r="14" class="f-trait"/><path d="M50 96h22l2 48h-24Z" class="f-trait"/><path d="M62 142H92V182" class="s-trait" stroke-width="10"/><path d="M66 106l22 12l14 -10" class="s-trait" stroke-width="7"/><path d="M98 94h14v14h-14z" class="f-acc"/>'
     '<circle cx="110" cy="42" r="19" class="f-carte s-acc" stroke-width="3"/><path d="M110 30v12l9 6" class="s-acc" stroke-width="3"/>' + T(138, 47, 'Pause', 't-acc', 'start')),
 11: ("Des tireurs sont aux cibles", "Deux personnes devant les cibles ; au pas de tir, un tireur et son arme sur la table.",
     SOL() + CIBLE(226, 112, 20) + CIBLE(290, 112, 20) + PERS(204, 184, .72, 'f-gris2') + PERS(262, 184, .72, 'f-gris2') + TABLE(74, 136, 72) + G(92, 118, .2, PIST(), ' translate(0 -40)') + PERS(38, 184, 1.05) + L(160, 60, 160, 196, 's-acc', 3, '7 7') + T(160, 50, 'Ligne de tir', 't-acc') + Q(76, 84)),
 12: ("Les lunettes de protection", "Une paire de lunettes de protection.",
     '<path d="M62 92L34 66M258 92L286 66" class="s-trait" stroke-width="8"/><path d="M58 84H262Q268 84 266 96L258 130Q252 150 226 150H200Q180 150 174 130Q170 114 160 114T146 130Q140 150 120 150H94Q68 150 62 130L54 96Q52 84 58 84Z" class="f-carte s-trait" stroke-width="7"/>'
     '<path d="M82 100l-8 0l8 28M212 100l-8 0l8 28" class="s-acc" stroke-width="4"/>' + Q(160, 48)),
 13: ("Incident de tir", "Un pistolet avec une cartouche coincée dans la culasse et un panneau d’attention.",
     G(50, 78, .95, PIST('<rect x="118" y="-2" width="36" height="16" rx="2" class="f-carte"/>')) + G(171, 52, 1, CART(0, 0, 1), ' rotate(20)') + '<path d="M156 58l-10 -10M196 54l12 -8M178 40l2 -14" class="s-acc" stroke-width="4"/><path d="M262 118l34 58h-68Z" class="f-jaune s-trait" stroke-width="4"/>' + T(262, 168, '!', 't-n')),
 14: ("À la maison : catégorie B", "Une maison et, à l’intérieur, un pistolet avec un point d’interrogation.",
     SOL() + MAISON(50, 186, 220, 100, 62) + G(88, 116, .5, PIST()) + Q(226, 138) + ETIQ(160, 84, 'Catégorie B')),
 15: ("À la maison : catégorie C", "Une maison et, à l’intérieur, une carabine avec un point d’interrogation.",
     SOL() + MAISON(50, 186, 220, 100, 62) + G(64, 122, .66, CARAB()) + Q(232, 140) + ETIQ(160, 84, 'Catégorie C')),
 16: ("Le lâcher", "Un tireur bras tendu vers une cible, une table de tir devant lui.",
     SOL() + TIREUR(56, 184, 1.15) + TABLE(92, 146, 74) + CIBLE(282, 100, 24) + Q(206, 56)),
 17: ("Et l’impact ?", "Un coup part d’un pistolet vers une cible marquée d’un point d’interrogation.",
     G(14, 80, .62, PIST()) + '<path d="M140 82l14 2l2 -14l8 11l12 -5l-5 10l15 4l-15 4l5 10l-12 -5l-8 11l-2 -14l-14 2l5 -8Z" class="f-jaune s-trait" stroke-width="2"/>' + L(192, 90, 206, 90, 's-gris', 3, '5 7') + CIBLE(258, 90, 44) + SOL() + Q(258, 90)),
 18: ("Pour bien viser", "Quatre éléments dans le désordre : la cible, le cran de mire, l’œil et le guidon.",
     ''.join('<rect x="%s" y="%s" width="142" height="90" rx="10" class="f-carte s-gris" stroke-width="2"/>' % p for p in ((12, 10), (166, 10), (12, 110), (166, 110)))
     + CIBLE(83, 44, 24, False) + T(83, 90, 'Cible') + CRAN(237, 42) + T(237, 90, 'Cran de mire') + OEIL(83, 144) + T(83, 190, 'Œil') + GUIDON(237, 142, 1.2) + T(237, 190, 'Guidon')),
 19: ("Que regardez-vous net ?", "Un œil, la ligne de mire et la cible, avec un point d’interrogation sur la ligne de mire et sur la cible.",
     OEIL(46, 110, 1.05) + L(84, 110, 122, 110, 's-acc', 3, '5 7') + L(204, 110, 232, 110, 's-acc', 3, '5 7') + CRAN(163, 112) + GUIDON(163, 110, .9) + CIBLE(270, 110, 32, False) + Q(163, 58) + Q(270, 50) + T(163, 168, 'Ligne de mire') + T(270, 168, 'Cible')),
 20: ("La hausse, vue de derrière", "Une cible avec des impacts et une flèche vers la droite ; dessous, la hausse avec une flèche de chaque côté.",
     CIBLE(130, 62, 48, False, ''.join('<circle cx="%s" cy="%s" r="5" class="f-jaune"/>' % p for p in ((108, 58), (117, 67), (104, 69), (114, 52)))) + FL(130, 62, 166, 62).replace('s-acc', 's-jaune') + T(192, 58, 'Impacts plus', 't', 'start') + T(192, 78, 'à droite', 't', 'start')
     + CRAN(130, 160, 1.15) + GUIDON(130, 160, .8) + FL(80, 162, 46, 162) + FL(180, 162, 214, 162) + Q(24, 162, 15) + Q(238, 162, 15) + T(130, 205, 'Hausse')),
}


def ecrire(racine):
    s = ['<svg xmlns="http://www.w3.org/2000/svg" style="display:none">',
         '<!-- Fichier fabriqué par outils/visuels_qcm.py : ne pas le modifier à la main. -->']
    for n, (_, _, d) in VISUELS.items():
        s.append('<symbol id="v%d" viewBox="0 0 320 210">%s</symbol>' % (n, styles(d)))
    open(os.path.join(racine, 'img', 'visuels-qcm.svg'), 'w', encoding='utf-8').write('\n'.join(s) + '\n</svg>\n')


def figure(n):
    leg, desc, _ = VISUELS[n]
    return ('<figure class="qv"><svg viewBox="0 0 320 210" role="img" aria-label="%s" focusable="false"><use href="img/visuels-qcm.svg?v=1#v%d"/></svg>'
            '<figcaption>%s</figcaption></figure>' % (desc, n, re.sub(r' ([?!:;])', '\u00a0\\1', leg)))


if __name__ == '__main__':
    ecrire(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
    print('img/visuels-qcm.svg :', len(VISUELS), 'visuels')
