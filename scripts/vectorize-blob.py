#!/usr/bin/env python3
"""Trace the alpha silhouette of public/hero-blob.png into a vector SVG mask.

Requires: python3 -m venv /tmp/blobvenv && /tmp/blobvenv/bin/pip install pillow
Outputs public/hero-blob.svg and its horizontal flip hero-blob-ltr.svg.
"""
import math
from PIL import Image

SRC = "public/hero-blob.png"
EPS = 1.4          # RDP simplification tolerance (source px)
SMOOTH = 2         # Chaikin iterations

img = Image.open(SRC).convert("RGBA")
W, H = img.size
px = img.load()
bmp = [[1 if px[x, y][3] > 24 else 0 for x in range(W)] for y in range(H)]

CW = [(-1, -1), (0, -1), (1, -1), (1, 0), (1, 1), (0, 1), (-1, 1), (-1, 0)]

def filled(x, y, grid=None):
    grid = bmp if grid is None else grid
    return 0 <= x < W and 0 <= y < H and grid[y][x]

def largest_component():
    seen = [[False] * W for _ in range(H)]
    best = []
    for y in range(H):
        for x in range(W):
            if bmp[y][x] and not seen[y][x]:
                stack, comp = [(x, y)], []
                seen[y][x] = True
                while stack:
                    cx, cy = stack.pop()
                    comp.append((cx, cy))
                    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nx, ny = cx + dx, cy + dy
                        if filled(nx, ny) and not seen[ny][nx]:
                            seen[ny][nx] = True
                            stack.append((nx, ny))
                if len(comp) > len(best):
                    best = comp
    for y in range(H):
        for x in range(W):
            bmp[y][x] = 0
    for x, y in best:
        bmp[y][x] = 1

def moore_trace(grid, require_start=True):
    start = None
    for y in range(H):
        for x in range(W):
            if grid[y][x]:
                start = (x, y)
                break
        if start:
            break
    if not start:
        if require_start:
            raise SystemExit("no opaque pixels")
        return []
    contour = [start]
    p = start
    b = (start[0] - 1, start[1])  # entered from the left
    for _ in range(W * H * 4):
        back = CW.index((b[0] - p[0], b[1] - p[1]))
        nxt = None
        for k in range(1, 9):
            j = (back + k) % 8
            q = (p[0] + CW[j][0], p[1] + CW[j][1])
            if filled(*q, grid):
                b = (p[0] + CW[(j - 1) % 8][0], p[1] + CW[(j - 1) % 8][1])
                nxt = q
                break
        if nxt is None:
            break
        if nxt == start and len(contour) > 8:
            break
        p = nxt
        contour.append(p)
    return contour

def hole_grid():
    # transparent px unreachable from the border = interior holes
    seen = [[False] * W for _ in range(H)]
    stack = []
    for x in range(W):
        for y in (0, H - 1):
            if not bmp[y][x] and not seen[y][x]:
                seen[y][x] = True
                stack.append((x, y))
    for y in range(H):
        for x in (0, W - 1):
            if not bmp[y][x] and not seen[y][x]:
                seen[y][x] = True
                stack.append((x, y))
    while stack:
        cx, cy = stack.pop()
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nx, ny = cx + dx, cy + dy
            if 0 <= nx < W and 0 <= ny < H and not bmp[ny][nx] and not seen[ny][nx]:
                seen[ny][nx] = True
                stack.append((nx, ny))
    return [[0 if bmp[y][x] or seen[y][x] else 1 for x in range(W)] for y in range(H)]

def rdp(pts, eps):
    if len(pts) < 3:
        return pts
    ax, ay = pts[0]; bx, by = pts[-1]
    dx, dy = bx - ax, by - ay
    den = math.hypot(dx, dy) or 1e-9
    worst, idx = 0.0, -1
    for i in range(1, len(pts) - 1):
        d = abs((pts[i][0] - ax) * dy - (pts[i][1] - ay) * dx) / den
        if d > worst:
            worst, idx = d, i
    if worst > eps:
        return rdp(pts[: idx + 1], eps) + rdp(pts[idx:], eps)[1:]
    return [pts[0], pts[-1]]

def simplify_closed(pts, eps):
    # split the loop at its leftmost / rightmost points, simplify each arc
    i_min = min(range(len(pts)), key=lambda i: pts[i][0])
    i_max = max(range(len(pts)), key=lambda i: pts[i][0])
    if i_max < i_min:
        i_min, i_max = i_max, i_min
    arc1 = pts[i_min : i_max + 1]
    arc2 = pts[i_max:] + pts[: i_min + 1]
    return rdp(arc1, eps)[:-1] + rdp(arc2, eps)[:-1]

def chaikin(pts):
    n = len(pts)
    out = []
    for i in range(n):
        a, b = pts[i], pts[(i + 1) % n]
        out.append((0.75 * a[0] + 0.25 * b[0], 0.75 * a[1] + 0.25 * b[1]))
        out.append((0.25 * a[0] + 0.75 * b[0], 0.25 * a[1] + 0.75 * b[1]))
    return out

def to_path(pts):
    return "M " + " L ".join(f"{x:.1f} {y:.1f}" for x, y in pts) + " Z"

def smooth(contour):
    poly = simplify_closed(contour, EPS)
    for _ in range(SMOOTH):
        poly = chaikin(poly)
    return poly

largest_component()
polys = [smooth(moore_trace(bmp))]

hg = hole_grid()
remaining = [[c for c in row] for row in hg]
n_holes = 0
while True:
    contour = moore_trace(remaining, require_start=False)
    if not contour:
        break
    if len(contour) > 24:  # ignore specks
        polys.append(smooth(contour))
        n_holes += 1
    # clear the traced component so the next hole can be found
    seen = [[False] * W for _ in range(H)]
    stack = [contour[0]]
    while stack:
        cx, cy = stack.pop()
        if not (0 <= cx < W and 0 <= cy < H) or seen[cy][cx] or not remaining[cy][cx]:
            continue
        seen[cy][cx] = True
        remaining[cy][cx] = 0
        stack += [(cx+1, cy), (cx-1, cy), (cx, cy+1), (cx, cy-1)]
print(f"holes traced: {n_holes}")

d = " ".join(to_path(p) for p in polys)
svg = (
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" '
    f'preserveAspectRatio="none"><path d="{d}" fill="#000" fill-rule="evenodd"/></svg>\n'
)
open("public/hero-blob.svg", "w").write(svg)

d_ltr = " ".join(to_path([(W - x, y) for x, y in p]) for p in polys)
svg_ltr = (
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" '
    f'preserveAspectRatio="none"><path d="{d_ltr}" fill="#000" fill-rule="evenodd"/></svg>\n'
)
open("public/hero-blob-ltr.svg", "w").write(svg_ltr)
print("done")
