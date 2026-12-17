"""Convert original site photos (downloaded raw) into responsive WebP set + manifest.
Usage: python3 tools/images.py <raw_dir> <out_dir>
"""
import sys, json, os, glob
from PIL import Image, ImageOps

RAW, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)

def raw(n):
    m = glob.glob(os.path.join(RAW, f"{n:03d}_*"))
    return m[0]

M = {}
def add(name, n, widths=(480, 960, 1440), q=78, crop=None):
    M[name] = (n, widths, q, crop)

# home / shared
add('hero-home', 3, (640, 1024, 1600, 2120))
add('cat-vikna', 4, (480, 700))
add('cat-dveri-mp', 5, (480, 700))
add('cat-dveri-mizh', 6, (480, 700))
add('cat-balkon', 8, (480, 700))
add('award-2023', 9, (640, 1100, 1680))
add('award-2021', 221, (480, 900))
add('cert-1', 10, (400, 634))
add('cert-2', 11, (400, 637))
add('office-front', 14, (640, 1000, 1440))
add('office-street', 15, (480, 800))
add('office-door', 12, (480, 640))
add('room-windows', 19, (480, 780))
add('gift', 60, (480, 630))
add('europe', 61, (480, 900, 1200))
# windows
add('hero-vikna', 21, (640, 1024, 1680))
for i, n in enumerate([20, 22, 23], 1): add(f'rehau-{i}', n, (480, 900, 1300))
for i, n in enumerate([24, 25], 1): add(f'veka-{i}', n, (480, 900, 1300))
for i, n in enumerate([26, 27, 28], 1): add(f'wds-{i}', n, (480, 900, 1300))
lam = ['zolotyi-dub','gorikh','dub-montana','antratsyt','temna-vyshnia','dub-sheffild','dub-sheffild-alp','dub-sheffild-siryi','dub-svitlyi','dub-terner','makhagoni','sriblyastyi']
for i, n in enumerate(range(29, 41)): add(f'lam-{lam[i]}', n, (200, 400))
for i, n in enumerate(range(52, 60), 1): add(f'vikna-work-{i}', n, (480, 800))
# quiz images
for k, n in {'q-house':44,'q-flat':45,'q-office':46,'q-white':48,'q-wood':49,'q-dark':50,
             'q-w1':226,'q-w2':227,'q-w3':228,'q-wbalc':229,'q-flatdoor':234,'q-balcdoor':113,
             'q-door1':114,'q-door15':115,'q-door2':116,'q-int1':179,'q-int2':180,'q-int-slide':181}.items():
    add(k, n, (320, 560))
for k, n in {'c-white':235,'c-brown':236,'c-dark':237,'c-light':238,'c-grey':239,'c-anthr':240,'c-black':241,
             'ci-white':246,'ci-brit':247,'ci-dark':248,'ci-light':249}.items():
    add(k, n, (240,))
# balcony
add('hero-balkon', 62, (640, 1024))
for v, n in zip(['1','5','9','3','6','11','13','16','16b'], range(64, 73)): add(f'balkon-v{v}', n, (400, 700))
add('balkon-catalog', 73, (480, 900, 1200))
add('balkon-adv', 74, (480, 1000))
for i, n in enumerate(range(75, 79), 1): add(f'balkon-work-{i}', n, (480, 900, 1200))
# metal-plastic doors
add('hero-dveri-mp', 79, (640, 921))
for m, n in zip(['1','7','9','13','16','29','31','2','3','4','5','6','16b','18','28','109','117'], range(81, 98)):
    add(f'mp-{m}', n, (360, 700))
for i, n in enumerate(range(99, 105), 1): add(f'mp-case-{i}', n, (480, 900))
add('mp-adv', 105, (480, 768))
for k, n in zip(['armuvannia','zamok','porig','kuty','ushchilnennia','petli'], range(106, 112)): add(f'part-{k}', n, (240, 400))
for i, n in enumerate(range(117, 125), 1): add(f'mp-work-{i}', n, (480, 900, 1400))
for i, n in enumerate([222, 223, 224], 1): add(f'mp-work2-{i}', n, (480, 900))
# armored
add('hero-bron', 125, (640, 1170))
for m, n in zip(['1','7','9','115','116','21','23','27','30','35','36','40','41','51','66','71','94'], range(127, 144)):
    add(f'br-{m}', n, (360, 700))
for i, n in enumerate(range(145, 148), 1): add(f'br-case-{i}', n, (480, 960))
add('br-adv', 148, (480, 1080))
for i, n in enumerate(range(150, 155), 1): add(f'br-work-{i}', n, (480, 960, 1680))
# interior
add('hero-mizh', 155, (640, 960))
for m, n in zip(['1','7','9','13','16','2','3','4','5','6','16b','18','28','109','117','133','137','144','157','203'], range(157, 177)):
    add(f'mz-{m}', n, (360, 700))
add('mz-adv', 178, (480, 514))
for i, n in enumerate(range(182, 189), 1): add(f'mz-work-{i}', n, (480, 900, 1400))
# facade
add('hero-facade', 191, (640, 1024, 1602))
add('f50', 192, (480, 1080)); add('f50sg', 196, (480, 1080)); add('spatial', 200, (480, 1080))
for i, n in enumerate([193, 194, 195, 197, 198, 199, 201, 202, 203], 1): add(f'facade-sys-{i}', n, (480, 900, 1400))
for i, n in enumerate(range(212, 220), 1): add(f'facade-work-{i}', n, (480, 900, 1400))
add('dq-mp', 244, (480, 700)); add('dq-mizh', 245, (480, 700))

manifest = {}
for name, (n, widths, q, crop) in M.items():
    im = Image.open(raw(n)); im = ImageOps.exif_transpose(im)
    has_alpha = im.mode in ('RGBA', 'LA', 'P') and 'transparency' in im.info or im.mode in ('RGBA', 'LA')
    if im.mode == 'P': im = im.convert('RGBA')
    if not has_alpha: im = im.convert('RGB')
    W, H = im.size
    ws = sorted({min(w, W) for w in widths})
    for w in ws:
        h = round(H * w / W)
        r = im if w == W else im.resize((w, h), Image.LANCZOS)
        r.save(os.path.join(OUT, f'{name}-{w}.webp'), 'WEBP', quality=q, method=6)
    manifest[name] = {'w': W, 'h': H, 'widths': ws}
# OG image
og = Image.open(raw(3)).convert('RGB'); og = ImageOps.fit(og, (1200, 630), Image.LANCZOS)
og.save(os.path.join(OUT, 'og.jpg'), 'JPEG', quality=82, optimize=True)
json.dump(manifest, open(os.path.join(OUT, 'manifest.json'), 'w'), indent=0)
print(len(manifest), 'images')
