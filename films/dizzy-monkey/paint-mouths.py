"""Run once after "cut": paints the mouths that came on the sheet over with skin (the film draws its own faces) and
closes the thin places the cut left in the coral shirt beside the collar. Free.  python paint-mouths.py"""
import cv2, numpy as np
A = 'public/art/%s.webp'
read = lambda n: cv2.imread(A % n, -1)
save = lambda n, im: cv2.imwrite(A % n, im, [cv2.IMWRITE_WEBP_QUALITY, 95])
def ell(im, c, r, a=0):
    m = np.zeros(im.shape[:2], np.uint8); cv2.ellipse(m, c, r, a, 0, 360, 255, -1); return m
def inpaint(im, m):
    rgb = cv2.inpaint(im[:, :, :3], m, 5, cv2.INPAINT_TELEA); s = cv2.GaussianBlur(rgb, (0, 0), 4); k = cv2.GaussianBlur(m, (0, 0), 1.2)[..., None] / 255.
    im[:, :, :3] = np.where(m[..., None] > 0, s * k + rgb * (1 - k), im[:, :, :3])
def flat(im, box, c, r):
    """everything in the gap of the beard that is not beard becomes plain skin"""
    x0, y0, x1, y1 = box; q = im[y0:y1, x0:x1, :3].astype(float)
    red = (q[:, :, 2] > q[:, :, 0] + 22)
    m = np.zeros(im.shape[:2], np.uint8); m[y0:y1, x0:x1][red] = 255; m &= ell(im, c, r)
    im[m > 0, :3] = (96, 137, 210)
    b = cv2.GaussianBlur(im[:, :, :3], (3, 3), 0); e = m > 0; im[e, :3] = b[e]
def shirt(im, polys):
    """coral laid UNDER the picture, in the triangle between collar and shoulder"""
    m = np.zeros(im.shape[:2], np.uint8)
    for p in polys: cv2.fillPoly(m, [np.array(p, np.int32)], 255, cv2.LINE_AA)
    a, b = im[:, :, 3] / 255., m / 255.
    out = a + b * (1 - a)
    for c, v in enumerate((108, 78, 238)): im[:, :, c] = np.where(out > 0, (im[:, :, c] * a + v * b * (1 - a)) / np.maximum(out, 1e-6), im[:, :, c])
    im[:, :, 3] = out * 255
def pale(im, box):
    """pinkish half-colours beside the collar become shirt"""
    x0, y0, x1, y1 = box; q = im[y0:y1, x0:x1]; h = cv2.cvtColor(q[:, :, :3], cv2.COLOR_BGR2HSV)
    m = (h[:, :, 1] > 25) & (h[:, :, 1] < 150) & (h[:, :, 2] > 150) & (q[:, :, 3] > 0)
    q[m, :3] = (108, 78, 238)

im = read('vikrameasy'); pale(im, (375, 306, 388, 362)); pale(im, (522, 300, 575, 345)); shirt(im, [[(386, 316), (372, 324), (372, 372), (384, 366)], [(537, 308), (566, 316), (560, 350), (505, 368)]]); save('vikrameasy', im)
im = read('vikramshock'); flat(im, (404, 222, 488, 280), (446, 248), (40, 28)); shirt(im, [[(368, 326), (338, 298), (330, 345), (375, 368)], [(524, 326), (556, 298), (562, 345), (518, 368)]]); save('vikramshock', im)
im = read('vikrampuzzled'); flat(im, (318, 226, 390, 276), (354, 250), (38, 26)); shirt(im, [[(276, 312), (262, 308), (262, 350), (286, 375)], [(431, 336), (472, 326), (468, 372), (424, 378)]]); save('vikrampuzzled', im)
im = read('vikramlaugh')
q = im[225:262, 238:320, :3].astype(float); far = np.abs(q - np.array((60, 40, 25))).sum(2) > 75
yy, xx = np.mgrid[225:262, 238:320]; far &= yy >= 226
m = np.zeros(im.shape[:2], np.uint8); m[225:262, 238:320][far] = 255
skin = im[262:267, 250:256, :3].reshape(-1, 3).mean(0); im[m > 0, :3] = skin
b = cv2.GaussianBlur(im[:, :, :3], (3, 3), 0); e = cv2.dilate(m, np.ones((3, 3), np.uint8)) > 0; im[e, :3] = b[e]
pale(im, (165, 268, 197, 302)); pale(im, (360, 268, 385, 302)); shirt(im, [[(196, 270), (165, 278), (170, 330), (202, 350)], [(362, 268), (392, 274), (385, 330), (356, 350)]]); save('vikramlaugh', im)
im = read('eshapoint'); inpaint(im, ell(im, (327, 236), (45, 29))); save('eshapoint', im)
im = read('eshalaugh'); inpaint(im, ell(im, (216, 238), (42, 28), -8)); save('eshalaugh', im)
