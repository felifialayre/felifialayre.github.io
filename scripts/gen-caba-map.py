"""
Genera la geometría del mapa de CabaMap.tsx a partir de datos reales.

NO corre en el build: se ejecuta a mano y su salida se pega en
src/components/CabaMap.tsx.

Entrada: límite administrativo de CABA en OpenStreetMap (relación 3082668),
bajado de Nominatim a caba_geo.json:

    curl -A "portfolio-build-script/1.0" \\
      "https://nominatim.openstreetmap.org/search?q=Ciudad+Autonoma+de+Buenos+Aires&format=json&polygon_geojson=1" \\
      | python3 -c "import json,sys; d=json.load(sys.stdin); json.dump([r for r in d if r['osm_id']==3082668][0]['geojson'], open('caba_geo.json','w'))"

Uso:  python3 scripts/gen-caba-map.py
"""

import json, math

RING = json.load(open('caba_geo.json'))['coordinates'][0][0]

# ---- proyección equirectangular con corrección por latitud ----
lons = [c[0] for c in RING]; lats = [c[1] for c in RING]
lon0, lon1 = min(lons), max(lons)
lat0, lat1 = min(lats), max(lats)
k = math.cos(math.radians((lat0 + lat1) / 2))

def raw(lon, lat):
    return ((lon - lon0) * k, (lat1 - lat))

W = 1000.0
sx = W / ((lon1 - lon0) * k)

def project(lon, lat):
    x, y = raw(lon, lat)
    return (x * sx, y * sx)

# ---- Douglas-Peucker ----
def perp(p, a, b):
    (x, y), (x1, y1), (x2, y2) = p, a, b
    dx, dy = x2 - x1, y2 - y1
    if dx == dy == 0:
        return math.hypot(x - x1, y - y1)
    t = max(0, min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy)))
    return math.hypot(x - (x1 + t * dx), y - (y1 + t * dy))

def dp(pts, eps):
    if len(pts) < 3:
        return pts
    i_max, d_max = 0, 0.0
    for i in range(1, len(pts) - 1):
        d = perp(pts[i], pts[0], pts[-1])
        if d > d_max:
            i_max, d_max = i, d
    if d_max <= eps:
        return [pts[0], pts[-1]]
    return dp(pts[:i_max + 1], eps)[:-1] + dp(pts[i_max:], eps)


def despike(pts, min_angle_deg=50):
    """Saca las espigas: vértices donde el contorno se dobla sobre sí mismo.
    Douglas-Peucker conserva los extremos de la costa del Puerto y eso
    produce picos de un pixel que no existen en la silueta real."""
    pts = pts[:]
    changed = True
    while changed and len(pts) > 8:
        changed = False
        out = []
        n = len(pts)
        for i in range(n):
            a, p, b = pts[(i - 1) % n], pts[i], pts[(i + 1) % n]
            v1 = (a[0] - p[0], a[1] - p[1])
            v2 = (b[0] - p[0], b[1] - p[1])
            n1 = math.hypot(*v1); n2 = math.hypot(*v2)
            if n1 == 0 or n2 == 0:
                changed = True
                continue
            cos = max(-1.0, min(1.0, (v1[0]*v2[0] + v1[1]*v2[1]) / (n1 * n2)))
            if math.degrees(math.acos(cos)) < min_angle_deg:
                changed = True   # es una espiga: la salteamos
                continue
            out.append(p)
        pts = out
    return pts

pts = despike([project(lon, lat) for lon, lat in RING], 60)
for eps in (14, 18, 22, 26, 30):
    simp = despike(dp(pts, eps), 55)
    if len(simp) <= 34:
        break
print(f'// vertices: {len(RING)} -> {len(simp)} (eps={eps})')

xs = [p[0] for p in simp]; ys = [p[1] for p in simp]
print(f'// bbox x {min(xs):.0f}..{max(xs):.0f}  y {min(ys):.0f}..{max(ys):.0f}')

rows, line = [], []
for x, y in simp:
    line.append(f'[{round(x)}, {round(y)}]')
    if len(line) == 6:
        rows.append('  ' + ', '.join(line) + ',')
        line = []
if line:
    rows.append('  ' + ', '.join(line) + ',')
print('const CABA_POINTS: [number, number][] = [')
print('\n'.join(rows))
print(']')

# ---- recorridos reales del subte ----
LINES = {
 'distributed': [(-58.3715,-34.6083),(-58.3927,-34.6093),(-58.4192,-34.6161),(-58.4409,-34.6194),(-58.4557,-34.6265),(-58.4694,-34.6309)],
 'systems':     [(-58.3703,-34.6027),(-58.3806,-34.6039),(-58.4055,-34.6039),(-58.4350,-34.5888),(-58.4535,-34.5866),(-58.4731,-34.5806),(-58.4915,-34.5754)],
 'networks':    [(-58.3745,-34.5925),(-58.3794,-34.6042),(-58.3806,-34.6179),(-58.3814,-34.6276)],
 'web':         [(-58.3730,-34.6076),(-58.3815,-34.6036),(-58.3975,-34.5994),(-58.4207,-34.5808),(-58.4349,-34.5744),(-58.4620,-34.5452)],
 'data':        [(-58.3740,-34.6089),(-58.3797,-34.6184),(-58.4010,-34.6230),(-58.4164,-34.6271),(-58.4349,-34.6314),(-58.4520,-34.6413),(-58.4620,-34.6453)],
 'games':       [(-58.3917,-34.5833),(-58.3960,-34.5879),(-58.4075,-34.5950),(-58.4100,-34.6005),(-58.4063,-34.6090),(-58.4027,-34.6160),(-58.4000,-34.6319),(-58.4047,-34.6366)],
}
print('\nconst NODES = [')
for key, stops in LINES.items():
    pp = [project(lo, la) for lo, la in stops]
    d = ' '.join(('M ' if i == 0 else 'L ') + f'{round(x)},{round(y)}' for i, (x, y) in enumerate(pp))
    ex, ey = pp[-1]
    print(f"  {{ id: '{key}', x: {round(ex)}, y: {round(ey)}, track: '{d}' }},")
print(']')

hx, hy = project(-58.3715, -34.6083)
print(f'\nconst HUB = {{ x: {round(hx)}, y: {round(hy)} }}')
