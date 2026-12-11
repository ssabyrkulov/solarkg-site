# Уменьшенные копии фото для srcset (img/sm/) и размеры всех фото (data/images.json).
# Новые фото не создаёт: только ресайз того, что лежит в img/.   python3 tools/images.py
import json, os
from PIL import Image
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src, dst = os.path.join(root, 'img'), os.path.join(root, 'img', 'sm')
os.makedirs(dst, exist_ok=True)
sizes = {}
for f in sorted(os.listdir(src)):
    p = os.path.join(src, f)
    if not os.path.isfile(p): continue
    im = Image.open(p); w, h = im.size
    entry = {'w': w, 'h': h}
    target = 700 if f.startswith('lineup') else 420
    if w > target * 1.3:
        sw, sh = target, round(h * target / w)
        out = os.path.join(dst, os.path.splitext(f)[0] + '.webp')
        im.resize((sw, sh), Image.LANCZOS).save(out, 'WEBP', quality=82, method=6)
        entry['sm'] = {'file': 'sm/' + os.path.basename(out), 'w': sw, 'h': sh}
    sizes[f] = entry
json.dump(sizes, open(os.path.join(root, 'data', 'images.json'), 'w'), indent=1)
print(len(sizes), 'images,', sum('sm' in e for e in sizes.values()), 'small copies')
