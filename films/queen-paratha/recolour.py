"""Run after `cut`, in the film's folder:  python3 recolour.py      (free, no money key needed)
Makes, from the bought pictures: the twin in marigold, the cousin's sister in jade, both twins without their crowns and the crown
by itself (the fountain lifts it off), the same lake with no water in it; and wipes the painted brows off "worried"."""
import json
import cv2, numpy as np
ART = 'public/art/'
art = json.load(open('data/art.json'))
load = lambda n: cv2.imread(f'{ART}{n}.webp', -1)
def save(n, q):
    cv2.imwrite(f'{ART}{n}.webp', q, [cv2.IMWRITE_WEBP_QUALITY, 93]); art[n] = [q.shape[1], q.shape[0], 'webp']
soft = lambda m, k=1.2: cv2.GaussianBlur(m.astype(np.float32), (0, 0), k)
def hsv(q): return cv2.cvtColor(q[..., :3], cv2.COLOR_BGR2HSV).astype(np.float32)

def silk(name, out, old, new, sat, val, head):
    """turns the hue of the silk; skin, gold and hair keep theirs. head = the silk starts below this row"""
    q = load(name); h = hsv(q); H, Sa, V = h[..., 0], h[..., 1], h[..., 2]
    d = np.abs((H - old + 90) % 180 - 90)
    m = (d < 15) & (Sa > (60 if old > 160 else 45)) & (V > 40)
    if old > 160: m &= ((H > 165) | (H < 3.5))
    m[:head] = False
    m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(m)
    for i in range(1, n):
        if st[i, 4] < 60: m[lab == i] = 0
    g = h.copy(); g[..., 0] = (new + (H - old + 90) % 180 - 90) % 180
    g[..., 1] = np.clip(Sa * sat, 0, 255); g[..., 2] = np.clip(255 * (V / 255) ** val, 0, 255)
    c = cv2.cvtColor(g.astype(np.uint8), cv2.COLOR_HSV2BGR).astype(np.float32)
    w = soft(m, .8)[..., None]
    r = q.copy(); r[..., :3] = np.clip(q[..., :3] * (1 - w) + c * w, 0, 255); save(out, r)

for n in ('queen', 'queensulk'): silk(n, n.replace('queen', 'twin'), 176, 17, 1.5, .62, 395)
for n in ('cousin', 'cousinsulk'): silk(n, n.replace('cousin', 'jade'), 135, 84, 1.25, .9, 385)

# the painted brows of "worried": the film draws all brows
q = load('worried'); m = np.zeros(q.shape[:2], np.uint8)
for x0, x1 in ((144, 224), (274, 340)):
    b = q[196:230, x0:x1, :3].astype(int).sum(2) < 470; m[196:230, x0:x1] = b
m = cv2.dilate(m, np.ones((7, 7), np.uint8)); q[..., :3] = cv2.inpaint(q[..., :3], m, 7, cv2.INPAINT_TELEA); save('worried', q)

# the crown by itself, and the head without it. dome = the outline of the hair under the crown
def crown(name, out, dome):
    q = load(name); h = hsv(q); H, Sa, V = h[..., 0], h[..., 1], h[..., 2]
    top = 175
    gold = ((H > 8) & (H < 32) & (Sa > 85) & (V > 95)) | ((H > 165) & (Sa > 90) & (V > 110))
    gold[top:] = False
    skin = np.zeros_like(gold); skin[88:, 352:392] = True; gold &= ~skin
    m = cv2.morphologyEx(gold.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(m); m = (lab == 1 + np.argmax(st[1:, 4])).astype(np.uint8)
    wide = cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
    c = q.copy(); c[..., 3] = (c[..., 3] * soft(cv2.dilate(m, np.ones((5, 5), np.uint8)), .8)).astype(np.uint8)
    ys, xs = np.nonzero(wide); box = (max(0, ys.min() - 6), ys.max() + 6, xs.min() - 6, xs.max() + 6)
    if name == 'queen': save('crown', c[box[0]:box[1], box[2]:box[3]]); art['crown'] = [box[3] - box[2], box[1] - box[0], 'webp']; print('crown box', box)
    r = q.copy(); hair = np.zeros(q.shape[:2], np.uint8); pts = np.array(dome, np.int32); cv2.fillPoly(hair, [pts], 1, cv2.LINE_AA)
    hole = cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15))) > 0
    r[hole] = 0
    inside = hole & (hair > 0); r[inside] = (44, 40, 48, 255)
    edge = np.zeros_like(hair); cv2.polylines(edge, [pts[:-2]], False, 1, 9, cv2.LINE_AA)
    e = (edge > 0) & cv2.dilate(hole.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool); r[e] = (22, 18, 22, 255)
    s = cv2.GaussianBlur(r, (0, 0), 1.3); near = cv2.dilate(hole.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0; r[near] = s[near]
    save(out, r)
def curve(P):
    P = [P[0], *P, P[-1]]; out = []
    for a, b, c, d in zip(P, P[1:], P[2:], P[3:]):
        a, b, c, d = map(np.array, (a, b, c, d))
        out += [tuple(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3)) for t in np.linspace(0, 1, 14)]
    return out
dome = curve([(172, 180), (188, 128), (224, 84), (266, 59), (310, 55), (356, 63), (398, 83), (430, 109), (462, 146), (469, 185)]) + [(469, 210), (172, 210)]
crown('queen', 'queenbare', dome); crown('twin', 'twinbare', dome)

# the lake without its water: the painting's own light and reflections, in the colours of wet sand
def dry(name, y0, allowed=None):
    im = cv2.imread(f'{ART}{name}.jpg').astype(np.float32); B, G, R = cv2.split(im); Hh, Ww = B.shape
    if allowed is None: m = ((B > R + 6) & (B > 105)).astype(np.uint8)
    else:
        m = np.zeros((Hh, Ww), np.uint8); k = Ww / 2112
        cv2.fillPoly(m, [np.array([((x + 96) * k, (y + 54) * k) for x, y in allowed], np.int32)], 1)
    m[:int((y0 + 54) * Ww / 2112)] = 0
    if allowed is None:
        k = Ww / 2112; e = int((636 + 54) * k); m[:e, :int((682 + 96) * k)] = 0; m[:e, int((1206 + 96) * k):] = 0
    if allowed is None: m[int((845 + 54) * Ww / 2112):] = 0
    L = cv2.GaussianBlur(im.mean(2), (0, 0), 2); L = (L - L[m > 0].mean()) * .55
    yy = np.linspace(0, 1, Hh)[:, None]
    sand = np.dstack([148 - 22 * yy + 0 * B, 196 - 18 * yy + 0 * B, 226 - 8 * yy + 0 * B]) + L[..., None]
    w = soft(m, 1.4)[..., None]; r = np.clip(im * (1 - w) + sand * w, 0, 255).astype(np.uint8)
    cv2.imwrite(f'{ART}{name}_dry.jpg', r, [cv2.IMWRITE_JPEG_QUALITY, 88]); art[name + '_dry'] = [Ww, Hh, 'jpg']
dry('terrace', 606)
dry('steps', 598, [(680, 601), (1353, 601), (1353, 660), (1467, 663), (1467, 728), (1530, 728), (1920, 803), (2030, 822), (2030, 1150), (-100, 1150), (-100, 808), (0, 797), (398, 728), (457, 722), (457, 668), (517, 660), (680, 658)])
json.dump(art, open('data/art.json', 'w'), indent=1, default=int)
