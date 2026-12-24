"""Fabrique qcm-fftir.html (QCM de sécurité de la FFTir, version d'entraînement).
Les questions et leurs corrections sont dans la liste Q ci-dessous : on modifie ici, puis on relance
    python3 outils/qcm_fftir.py
La page ne montre jamais les bonnes réponses : seul le score est affiché (js/qcm.js).
Les bonnes réponses sont codées dans l'attribut data-k du formulaire (une valeur par question,
masque des cases à cocher, brouillé par la clé K) : elles n'apparaissent pas en clair dans la page.
Les explications ci-dessous servent de mémo pour l'équipe ; elles ne sont pas publiées."""
import html, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import visuels_qcm  # visuel à droite de chaque question : la situation, jamais la réponse

# (numéro, partie, question, [(réponse, bonne ?)], explication)
Q = [
 (1, 's', "Pour aller de chez vous au stand, comment transportez-vous votre arme ?", [
   ("Vide de toute munition", True), ("Dans un étui de ceinture (holster)", False),
   ("Démontée : une pièce de sécurité est retirée", True), ("Portée sur vous", False),
   ("Dans une mallette ou une housse", True), ("Chargée", False),
   ("Munie d’un dispositif qui empêche de s’en servir tout de suite (verrou de pontet par exemple)", True)],
  "L’arme voyage vide, rangée dans une mallette ou une housse, et démontée ou verrouillée. Votre licence en cours de validité vous autorise à la transporter."),
 (2, 's', "Les munitions peuvent-elles voyager dans la même mallette que l’arme ?", [
   ("Oui", False), ("Non, dans un contenant à part", True)],
  "Arme et munitions voyagent séparément."),
 (3, 's', "En arrivant au stand, que faites-vous ?", [
   ("Je sors l’arme de sa mallette et je la porte jusqu’au pas de tir", False),
   ("J’apporte la mallette au pas de tir et je n’en sors l’arme qu’à cet endroit", True)],
  "L’arme ne sort de sa mallette qu’au pas de tir. Vous la mettez alors en sécurité et la posez sur la table, canon vers les cibles."),
 (4, 's', "Mettre une arme en sécurité, c’est :", [
   ("Démonter la culasse ou le barillet", False), ("Retirer le chargeur et les munitions", True),
   ("Ouvrir la culasse, ou basculer le barillet une fois vidé", True),
   ("Vérifier de l’œil et du doigt qu’il ne reste aucune munition", True),
   ("Placer un drapeau de sécurité dans la chambre", True)],
  "On vide l’arme, on ouvre et on maintient ouverte la culasse (ou le barillet), on vérifie de l’œil et du doigt, puis on place le drapeau de sécurité. Ne comptez jamais sur les seules sûretés mécaniques."),
 (5, 's', "Qu’appelle-t-on une arme approvisionnée ?", [
   ("Une arme qui contient au moins une munition", True), ("Une arme dont la culasse est fermée", False),
   ("Une arme dont le chien est armé", False)],
  "Une arme approvisionnée contient une ou plusieurs munitions, sans être forcément prête à tirer."),
 (6, 's', "Qu’appelle-t-on une arme prête à tirer ?", [
   ("Une arme approvisionnée", False), ("Une arme dont la culasse est fermée", False),
   ("Une arme dont le moindre appui sur la queue de détente fait partir le coup", True)],
  "Prête à tirer : toute action sur la queue de détente fait partir le coup."),
 (7, 's', "Faut-il toujours considérer une arme comme chargée ?", [("Oui", True), ("Non", False)],
  "Toujours. Tant que vous n’avez pas vérifié vous-même qu’elle est vide, une arme est chargée."),
 (8, 's', "Un tireur peut-il diriger son arme vers une personne ?", [("Oui", False), ("Non", True)],
  "Jamais, même vide. C’est un motif d’exclusion."),
 (9, 's', "Où un tireur peut-il viser à vide, même avec une arme vide ?", [
   ("Vers une personne", False), ("Dans un endroit prévu pour cela", True),
   ("Au pas de tir, vers les cibles, quand personne ne se trouve vers les cibles", True),
   ("En dehors des stands", False)],
  "Les visées à vide se font au pas de tir, vers les cibles, quand personne n’est devant. En compétition, l’arbitre peut prévoir un endroit à part."),
 (10, 's', "Vous faites une pause, assis derrière le pas de tir ; votre arme est chargée. Que faites-vous ?", [
   ("Je la mets en sécurité", True), ("Je la démonte", False), ("Je la laisse chargée sur la table de tir", False)],
  "Pour toute pause en dehors du poste, l’arme est mise en sécurité et posée sur la table, canon vers les cibles, avec son drapeau."),
 (11, 's', "D’autres tireurs sont partis aux cibles. Qu’avez-vous le droit de faire au pas de tir ?", [
   ("Régler mon arme", False), ("Laisser le chargeur en place", False), ("Manipuler mon arme", False),
   ("Ne pas toucher mon arme", True)],
  "Les armes sont mises en sécurité avant que quelqu’un aille aux cibles. Ensuite, personne ne touche une arme tant que quelqu’un est devant la ligne de tir."),
 (12, 's', "Le port de lunettes de protection est :", [
   ("Obligatoire dans toutes les disciplines", False), ("Recommandé dans toutes les disciplines", True),
   ("Obligatoire dans certaines disciplines", True)],
  "Les lunettes sont fortement recommandées partout et obligatoires dans certaines disciplines, comme les armes anciennes ou le tir sportif de vitesse. Aux armes à feu, le casque antibruit est obligatoire."),
 (13, 's', "Votre arme chargée a un incident de tir. Que pouvez-vous faire ?", [
   ("Appeler un responsable du club sans quitter mon poste de tir", True),
   ("La réparer dans le stand, derrière le pas de tir", False), ("La mettre en sécurité", True),
   ("La remettre en état au pas de tir, canon vers les cibles ou la butte de tir", True)],
  "Levez la main libre, gardez le canon vers les cibles et appelez un responsable. Tout se fait au poste de tir, canon vers les cibles, jamais derrière le pas de tir."),
 (14, 's', "À la maison, comment rangez-vous une arme soumise à autorisation (catégorie B) ?", [
   ("Dans un coffre-fort, une armoire forte ou une pièce forte", True),
   ("Dans une mallette fermée à clé", False),
   ("Ses munitions dans le même coffre-fort, la même armoire forte ou la même pièce forte", True)],
  "L’arme mise en sécurité, ses éléments et ses munitions sont rangés dans un coffre-fort, une armoire forte ou une pièce forte."),
 (15, 's', "Et une arme soumise à déclaration ou à enregistrement (catégorie C) ? Trois réponses sont bonnes.", [
   ("Dans une mallette fermée à clé", False), ("Dans un coffre-fort ou une armoire forte", True),
   ("En retirant une pièce essentielle, qui la rend inutilisable", True),
   ("Avec un dispositif qui empêche de l’emporter", True)],
  "Coffre-fort ou armoire forte, pièce essentielle retirée et rangée à part, ou dispositif qui empêche de l’emporter. Les munitions sont rangées à part, hors d’accès libre."),
 (16, 't', "En quoi consiste le lâcher ?", [
   ("Appuyer sur la queue de détente jusqu’au départ du coup", True), ("Poser son arme sur la table de tir", False)],
  "Le lâcher est l’action du doigt sur la queue de détente, qui fait partir le coup."),
 (17, 't', "Que peut provoquer un mauvais lâcher ?", [
   ("Enrayer l’arme", False), ("Faire bouger l’arme au départ du coup", True),
   ("Manquer le point visé", True)],
  "Un « coup de doigt » déplace l’arme au moment du départ : le projectile n’arrive pas là où vous visiez."),
 (18, 't', "Quels éléments alignez-vous pour bien viser ?", [
   ("Le guidon", True), ("L’œil", True), ("Le cran de mire", True), ("La cible", True)],
  "Viser, c’est aligner l’œil, les organes de visée (cran de mire et guidon) et la cible."),
 (19, 't', "L’œil ne voit pas net à plusieurs distances en même temps. Que regardez-vous net ?", [
   ("Le visuel de la cible", False), ("La ligne de mire : le guidon dans le cran de mire", True)],
  "On regarde net les organes de visée, surtout le guidon. Le visuel paraît un peu flou : c’est normal."),
 (20, 't', "Pour envoyer vos impacts plus à droite, de quel côté déplacez-vous la hausse ?", [
   ("À gauche", False), ("À droite", True)],
  "On déplace la hausse du côté où l’on veut déplacer les impacts."),
]

def E(t):
    """Échappe le texte et met une espace insécable avant ? ! : ; (typographie française)."""
    return re.sub(r' ([?!:;])', '\u00a0\\1', html.escape(t))




K = 0x5A3C

# Picto de chaque question (img/pictos-qcm.svg) : il illustre le thème, jamais la réponse.
PICTO = {1: 'mallette', 2: 'munitions', 3: 'stand', 4: 'drapeau', 5: 'cartouche', 6: 'detente', 7: 'attention',
         8: 'direction', 9: 'visee', 10: 'pause', 11: 'cibles', 12: 'lunettes', 13: 'incident', 14: 'coffre',
         15: 'cadenas', 16: 'lacher', 17: 'lacher', 18: 'alignement', 19: 'oeil', 20: 'hausse',
         21: 'motivation', 22: 'ethique'}


def pq(n):
    return '<svg class="pq" aria-hidden="true" focusable="false"><use href="img/pictos-qcm.svg#p-%s"/></svg>' % PICTO[n]


def bloc(n, q, rep, expl):
    plus = sum(1 for _, b in rep if b) > 1
    lis = []
    for i, (t, b) in enumerate(rep):
        rid = 'q%d-%d' % (n, i + 1)
        lis.append('<li><input type="checkbox" id="%s" name="q%d" value="%d"><label for="%s">%s</label></li>'
                   % (rid, n, i + 1, rid, E(t)))
    return ('<div class="qrow"><fieldset class="qq" id="question-%d"><legend>%s<span class="qn">%d</span> %s</legend>'
            '<p class="qh">%s</p><ul class="qr">%s</ul></fieldset>%s</div>'
            % (n, pq(n), n, E(q), 'Plusieurs réponses possibles.' if plus else 'Une seule bonne réponse.', ''.join(lis), visuels_qcm.figure(n)))


def code(n, rep):
    m = sum(1 << i for i, (_, b) in enumerate(rep) if b)
    return format(m ^ ((K * n) & 0xFFFF), 'x')


sec = '\n'.join(bloc(n, q, r, x) for n, p, q, r, x in Q if p == 's')
tec = '\n'.join(bloc(n, q, r, x) for n, p, q, r, x in Q if p == 't')

# Page du Manuel de tir sportif (numéros imprimés) où se trouve la réponse de chaque question.
MANUEL = 'https://www.fftir.org/wp-content/uploads/2026/04/Manuel-de-tir-sportif-148x210-032026-j-web.pdf'
PAGES = {1: 6, 2: 6, 3: 6, 4: 6, 5: 6, 6: 6, 7: 6, 8: 6, 9: 7, 10: 7, 11: 7, 12: 7, 13: 7, 14: 7, 15: 7,
         16: 44, 17: 44, 18: 40, 19: 41, 20: 42, 21: 8, 22: 4}
OUVERTES = [(21, "Pourquoi avez-vous choisi le tir sportif ?"),
            (22, "Sur quels principes reposent l’éthique de la FFTir et du tir sportif ?")]
# Questions qui ont une animation de révision (js/anim-revision.js, objet ANIMS) : numéro → identifiant.
ANIM = {n: 'q%d' % n for n in range(1, 21)}
EXT = ('<span aria-hidden="true"> ↗</span><span class="vh"> (PDF, nouvel onglet)</span>')


def rev(n, q):
    p = PAGES[n]
    return ('<li class="rv" id="revision-%d"><p class="rv-q">%s<span class="qn">%d</span> %s</p>'
            '<p class="rv-p">Réponse dans le manuel : <b>page %d</b></p>'
            '<p class="rv-bs"><button type="button" class="rv-b rv-ici" data-page="%d" aria-expanded="false" hidden>Afficher ici</button>'
            '<a class="rv-b" href="%s#page=%d" target="_blank" rel="noopener">Afficher la page %d%s</a>%s</p>'
            '<div class="rv-vue" hidden></div>%s</li>'
            % (n, pq(n), n, E(q), p, p, MANUEL, p, p, EXT,
               ('<button type="button" class="rv-b rv-anim" data-anim="%s" aria-expanded="false">▶ Comprendre en animation</button>' % ANIM[n]) if n in ANIM else '',
               '<div class="rv-anim-vue" hidden></div>' if n in ANIM else ''))


ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
visuels_qcm.ecrire(ROOT)
modele = open(os.path.join(ROOT, 'outils', 'qcm-fftir.modele.html'), encoding='utf-8').read()
cle = '.'.join(code(n, r) for n, p, q, r, x in Q)
page = modele.replace('<!--SECURITE-->', sec).replace('<!--TECHNIQUE-->', tec).replace('data-k=""', 'data-k="%s"' % cle)
assert '<!--SECURITE-->' not in page and '<!--TECHNIQUE-->' not in page
open(os.path.join(ROOT, 'qcm-fftir.html'), 'w', encoding='utf-8').write(page)
print('qcm-fftir.html :', len(Q), 'questions')

# --- révision dans l'accueil (index.html, entre <!--REVISION--> et <!--/REVISION-->), sans les réponses
INTRO = ('<p class="rv-intro">Pour chaque question, voici la page du Manuel de tir sportif de la FFTir où se trouve '
         'la réponse. Le bouton ouvre le manuel à cette page : lisez-la, trouvez la réponse, puis '
         '<a href="qcm-fftir.html">refaites le QCM</a>.</p>')


def section(id_, kicker, titre, items, intro=''):
    return ('<section id="%s"><div class="kicker">%s</div><h2>%s</h2>\n%s<ol class="rvl">\n%s\n</ol></section>'
            % (id_, kicker, titre, intro + '\n' if intro else '', items))


rev_html = '\n'.join([
    section('securite', '15 questions', 'Réviser la sécurité', '\n'.join(rev(n, q) for n, p, q, r, x in Q if p == 's'), INTRO),
    section('technique', '5 questions', 'Réviser la technique', '\n'.join(rev(n, q) for n, p, q, r, x in Q if p == 't')),
    section('questions-ouvertes', 'Motivation et éthique', 'Les deux questions ouvertes', '\n'.join(rev(n, q) for n, q in OUVERTES)),
])
acc = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
a, b = acc.index('<!--REVISION-->') + len('<!--REVISION-->'), acc.index('<!--/REVISION-->')
acc = acc[:a] + '\n' + rev_html + '\n' + acc[b:]
open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8').write(acc)
print('index.html : révision de', len(Q) + len(OUVERTES), 'questions')

# --- version papier vierge (qcm-fftir-papier.html), sans les réponses
def feuille(n, q, rep):
    plus = sum(1 for _, b in rep if b) > 1
    deux = ' deux' if len(rep) > 2 and max(len(t) for t, _ in rep) <= 42 else ''
    lis = ''.join('<li><span class="cb" aria-hidden="true"></span>%s</li>' % E(t) for t, _ in rep)
    return ('<div class="f-q"><p class="f-qt">%d. %s</p><p class="f-qh">%s</p><ul class="f-o%s">%s</ul></div>'
            % (n, E(q), 'Plusieurs réponses possibles.' if plus else 'Une seule bonne réponse.', deux, lis))


def ouverte(n, q):
    return ('<div class="f-q"><p class="f-qt">%d. %s</p><div class="f-lignes">%s</div></div>'
            % (n, E(q), '<span></span>' * 4))


m3 = open(os.path.join(ROOT, 'outils', 'qcm-fftir-papier.modele.html'), encoding='utf-8').read()
p3 = (m3.replace('<!--SECURITE-->', '\n'.join(feuille(n, q, r) for n, p, q, r, x in Q if p == 's'))
        .replace('<!--TECHNIQUE-->', '\n'.join(feuille(n, q, r) for n, p, q, r, x in Q if p == 't'))
        .replace('<!--OUVERTES-->', '\n'.join(ouverte(n, q) for n, q in OUVERTES)))
open(os.path.join(ROOT, 'qcm-fftir-papier.html'), 'w', encoding='utf-8').write(p3)
print('qcm-fftir-papier.html :', len(Q) + len(OUVERTES), 'questions')

# --- page interne de statistiques (statistiques.html) : textes des questions pour js/statistiques.js
import json as _json
m4 = open(os.path.join(ROOT, 'outils', 'statistiques.modele.html'), encoding='utf-8').read()
qs = [{"n": n, "q": q, "p": PAGES[n], "s": p, "i": PICTO[n]} for n, p, q, r, x in Q]
open(os.path.join(ROOT, 'statistiques.html'), 'w', encoding='utf-8').write(
    m4.replace('/*QUESTIONS*/[]', _json.dumps(qs, ensure_ascii=False)))
print('statistiques.html :', len(qs), 'questions')
