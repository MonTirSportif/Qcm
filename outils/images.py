"""Images du site QCM : picto, favicon, icônes d'application, image de partage.
Usage : python3 outils/images.py <dossier du site>
Nécessite cairocffi, fonttools, brotli et Pillow."""
import math, os, subprocess, sys
from fontTools.ttLib import TTFont

OUT = sys.argv[1]
TMP = os.environ.get('TMP', '/tmp')
fd = os.path.expanduser('~/.fonts'); os.makedirs(fd, exist_ok=True)
for n in ['barlow-condensed-latin-700-normal', 'inter-latin-500-normal']:
    f = TTFont(OUT + '/fonts/' + n + '.woff2'); f.flavor = None; f.save(fd + '/' + n + '.ttf')
subprocess.run(['fc-cache', '-f'], check=False)
import cairocffi as cairo
from PIL import Image


def rgb(h): return tuple(int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))


NAVY = rgb('#1B3D8F')
ACC = rgb('#0284C7')      # couleur d'identité du site QCM
ACCF = rgb('#0369A1')     # variante foncée (textes)


def rrect(cr, x, y, w, h, r):
    cr.new_path()
    cr.arc(x + w - r, y + r, r, -math.pi / 2, 0); cr.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    cr.arc(x + r, y + h - r, r, math.pi / 2, math.pi); cr.arc(x + r, y + r, r, math.pi, 1.5 * math.pi); cr.close_path()


def sheet(cx, cy, s, cr):
    """Feuille de QCM : 3 cases, celle du milieu cochée. Centrée en (cx, cy), hauteur ~ s."""
    u = s / 100.0
    w, h = 74 * u, 96 * u; x, y = cx - w / 2, cy - h / 2
    rrect(cr, x, y, w, h, 8 * u); cr.set_source_rgb(1, 1, 1); cr.fill_preserve()
    cr.set_source_rgb(*ACC); cr.set_line_width(5 * u); cr.stroke()
    cr.set_line_cap(cairo.LINE_CAP_ROUND)
    for i in range(3):
        by = y + 18 * u + i * 26 * u; bx = x + 12 * u; b = 14 * u
        rrect(cr, bx, by, b, b, 3 * u)
        if i == 1:
            cr.set_source_rgb(*ACC); cr.fill()
            cr.set_source_rgb(1, 1, 1); cr.set_line_width(3.4 * u)
            cr.move_to(bx + 3 * u, by + 7.5 * u); cr.line_to(bx + 6 * u, by + 10.5 * u); cr.line_to(bx + 11 * u, by + 3.5 * u); cr.stroke()
        else:
            cr.set_source_rgb(*ACC); cr.set_line_width(3 * u); cr.stroke()
        cr.set_source_rgb(*ACC); cr.set_line_width(4 * u)
        cr.move_to(bx + b + 8 * u, by + b / 2); cr.line_to(x + w - 12 * u, by + b / 2); cr.stroke()


def picto(size):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, size, size); cr = cairo.Context(s)
    c = size / 2; r = size * 0.43
    cr.set_line_width(size * 0.035); cr.set_line_cap(cairo.LINE_CAP_ROUND); cr.set_source_rgb(*NAVY)
    cr.arc(c, c, r, math.radians(-60), math.radians(235)); cr.stroke()
    sheet(c, c * 1.02, size * 0.6, cr)
    return s


os.makedirs(OUT + '/img/app', exist_ok=True); os.makedirs(OUT + '/img/partage', exist_ok=True)
picto(256).write_to_png(OUT + '/img/picto-qcm.png')
Image.open(OUT + '/img/picto-qcm.png').save(OUT + '/img/picto-qcm.webp', quality=90)
picto(96).write_to_png(OUT + '/img/favicon-qcm.png')


def app(size, maskable=False):
    s = cairo.ImageSurface(cairo.FORMAT_RGB24, size, size); cr = cairo.Context(s)
    cr.set_source_rgb(*ACCF); cr.paint()
    k = 0.8 if maskable else 1.0
    c = size / 2; cy = size * (0.43 if not maskable else 0.45); r = size * 0.27 * k
    cr.set_source_rgb(1, 1, 1); cr.arc(c, cy, r, 0, 2 * math.pi); cr.fill()
    cr.set_source_rgb(*NAVY); cr.set_line_width(size * 0.012 * k); cr.set_line_cap(cairo.LINE_CAP_ROUND)
    cr.arc(c, cy, r * 0.86, math.radians(-60), math.radians(235)); cr.stroke()
    sheet(c, cy * 1.01, r * 1.15, cr)
    cr.select_font_face('Barlow Condensed', cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD)
    cr.set_font_size(size * 0.11 * k); t = 'QCM'
    e = cr.text_extents(t); cr.set_source_rgb(1, 1, 1)
    cr.move_to(c - e[4] / 2, cy + r + size * 0.15 * k); cr.show_text(t)
    return s


app(192).write_to_png(OUT + '/img/app/icone-192.png')
app(512).write_to_png(OUT + '/img/app/icone-512.png')
app(512, maskable=True).write_to_png(OUT + '/img/app/icone-maskable-512.png')
app(180).write_to_png(OUT + '/img/app/apple-touch-icon.png')


def partage(path, kicker, title_lines):
    W, H = 1200, 630
    s = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H); cr = cairo.Context(s)
    cr.set_source_rgb(*rgb('#E9ECF0')); cr.paint()
    cr.set_source_rgb(*ACC); cr.rectangle(0, 0, 28, H); cr.fill()
    rrect(cr, 80, 70, 1050, 490, 36); cr.set_source_rgb(1, 1, 1); cr.fill()
    logo = cairo.ImageSurface.create_from_png(TMP + '/logo.png')
    sc = 180 / logo.get_width(); cr.save(); cr.translate(130, 105); cr.scale(sc, sc); cr.set_source_surface(logo, 0, 0); cr.paint(); cr.restore()
    cr.set_source_surface(picto(200), 880, 95); cr.paint()
    cr.select_font_face('Inter', cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_NORMAL)
    cr.set_font_size(27); cr.set_source_rgb(*ACCF); cr.move_to(130, 300); cr.show_text(kicker)
    cr.select_font_face('Barlow Condensed', cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD)
    cr.set_font_size(78); cr.set_source_rgb(*rgb('#1B2430'))
    for i, l in enumerate(title_lines): cr.move_to(130, 390 + i * 82); cr.show_text(l)
    cr.select_font_face('Inter', cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_NORMAL)
    cr.set_font_size(27); cr.set_source_rgb(*rgb('#5A6676'))
    t = 'qcm.montirsportif.com'; e = cr.text_extents(t); cr.move_to(1075 - e[4], 530); cr.show_text(t)
    s.write_to_png(TMP + '/partage.png')
    Image.open(TMP + '/partage.png').convert('RGB').save(path, quality=88)


Image.open(OUT + '/img/logo.png').convert('RGBA').save(TMP + '/logo.png')
partage(OUT + '/img/partage/index.jpg', 'QCM · MONTIRSPORTIF', ['Les QCM du tir sportif', 'Réviser et se tester'])
