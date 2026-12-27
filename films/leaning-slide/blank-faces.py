#!/usr/bin/env python3
"""Paints skin over the mouths and brows that came painted on the people sheet, so that faces.tsx can draw them.
Run it once, straight after "cut" (it needs opencv). The beard stays."""
import os
import cv2
import numpy as np

ART = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'public', 'art')
# a mouth is covered by one flat shape: ('oval', x, y, half width, half height, degrees) or ('poly', [points])
MOUTHS = {
    'sanalaugh': ('oval', 159, 233, 48, 30, 4),
    'vikrambig': ('poly', [(555, 268), (560, 258), (576, 256), (598, 259), (622, 255), (636, 257), (642, 268), (640, 284), (624, 299), (598, 299), (573, 299), (557, 284)]),
    'vikramwheel': ('oval', 481, 268, 37, 11, 3),
    'vikramsure': ('oval', 356, 269, 41, 11, 0),
    'vikramoops': ('poly', [(320, 286), (327, 269), (344, 261), (371, 261), (387, 269), (394, 286), (394, 309), (381, 315), (334, 315), (321, 309)]),
    'vikramsorry': ('oval', 199, 286, 36, 11, -13),
}
# brows: the box around each, and how high the shadow of the hat reaches there
BROWS = {'vikramoops': [(280, 138, 336, 176), (378, 138, 440, 176)], 'vikramsorry': [(114, 172, 152, 206), (186, 167, 244, 192)]}


def near(bgr, box):
    """the flat skin colour of an area: the middle value of its light pixels"""
    x0, y0, x1, y1 = box
    p = bgr[y0:y1, x0:x1].reshape(-1, 3)
    p = p[(p[:, 2] > 185) & (p[:, 0] < 120)]
    return np.median(p, axis=0)


for name, m in MOUTHS.items():
    path = os.path.join(ART, name + '.webp')
    im = cv2.imread(path, cv2.IMREAD_UNCHANGED)
    bgr = im[:, :, :3].astype(np.float32)
    big = np.zeros((im.shape[0] * 4, im.shape[1] * 4), np.uint8)
    if m[0] == 'oval':
        _, x, y, w, h, a = m
        cv2.ellipse(big, (x * 4, y * 4), (w * 4, h * 4), a, 0, 360, 255, -1)
        box = (x - w, y - h - 60, x + w, y - h - 34) if name == 'sanalaugh' else (x - w - 6, y - h, x + w + 6, y + h + 8)
    else:
        cv2.fillPoly(big, [np.array(m[1]) * 4], 255)
        xs, ys = zip(*m[1])
        box = (min(xs), min(ys), max(xs), max(ys))
    k = cv2.resize(cv2.GaussianBlur(big, (0, 0), 5), (im.shape[1], im.shape[0]), interpolation=cv2.INTER_AREA)[:, :, None] / 255
    bgr = bgr * (1 - k) + near(bgr, box) * k
    for x0, y0, x1, y1 in BROWS.get(name, []):
        part = bgr[y0:y1, x0:x1]
        dark = (part[:, :, 2] < 170).astype(np.uint8) * 255
        soft = cv2.GaussianBlur(cv2.dilate(dark, np.ones((9, 9), np.uint8)), (0, 0), 1)[:, :, None] / 255
        fill = np.zeros_like(part)
        fill[:] = near(bgr, (x0, y1, x1, y1 + 14))
        if name == 'vikramoops':  # the shadow of the hat runs behind the brow
            yy, xx = np.mgrid[y0:y1, x0:x1]
            fill[yy < 155 + (xx - 357) ** 2 * 0.0012] = bgr[140, 357]
        bgr[y0:y1, x0:x1] = part * (1 - soft) + fill * soft
    im[:, :, :3] = np.clip(bgr, 0, 255).astype(np.uint8)
    cv2.imwrite(path, im, [cv2.IMWRITE_WEBP_QUALITY, 95])
    print(name, 'done')
