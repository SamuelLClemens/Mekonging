// Pure helpers for the numbered map pins and the weather chips (split out of map.js, MK-P2).

// Pins closer than a thumb overlap their tap boxes. Push every such pair apart, a little at a time
// and along the larger gap (the 44 px boxes are squares), so a pin moves only as far as it must;
// pins on the very same spot leave in opposite directions by their order. `pts` are screen
// positions [{x, y}]; returns one [dx, dy] offset per point, [0, 0] where the pin stays put.
export function spreadOffsets(pts, gapPx) {
  const pos = pts.map((q) => ({ x: q.x, y: q.y }));
  for (let it = 0; it < 60; it++) {
    let moved = false;
    for (let i = 0; i < pos.length; i++) {
      for (let j = i + 1; j < pos.length; j++) {
        const dx = pos[j].x - pos[i].x, dy = pos[j].y - pos[i].y;
        const gap = Math.max(Math.abs(dx), Math.abs(dy));
        if (gap >= gapPx) continue;
        const alongX = Math.abs(dx) > Math.abs(dy) || (Math.abs(dx) === Math.abs(dy) && j % 2 === 0);
        const sgn = (alongX ? dx : dy) >= 0 ? 1 : -1;
        const push = (gapPx - gap) / 2 + 0.25;
        if (alongX) { pos[i].x -= sgn * push; pos[j].x += sgn * push; } else { pos[i].y -= sgn * push; pos[j].y += sgn * push; }
        moved = true;
      }
    }
    if (!moved) break;
  }
  return pos.map((p, i) => {
    const dx = p.x - pts[i].x, dy = p.y - pts[i].y;
    return Math.hypot(dx, dy) < 0.5 ? [0, 0] : [dx, dy];
  });
}

// The map's own buttons (style toggle, zoom, locate) as boxes in the container's own pixels.
export function controlBoxes(containerEl) {
  const cr = containerEl.getBoundingClientRect();
  return [...containerEl.querySelectorAll('.maplibregl-ctrl-group, .maplibregl-ctrl-geolocate')].map((e) => {
    const r = e.getBoundingClientRect();
    return { x0: r.left - cr.left, x1: r.right - cr.left, y0: r.top - cr.top, y1: r.bottom - cr.top };
  }).filter((r) => r.x1 > r.x0);
}

// Greedy pixel-space clustering so dense areas (e.g. Bangkok) stay readable when zoomed out: a point
// within `px` of an existing cluster centre joins it, else it starts a new one.
export function clusterByPixels(map, list, px) {
  const clusters = [];
  (list || []).forEach((p) => {
    if (!p.coords) return;
    let xy; try { xy = map.project([p.coords.lng, p.coords.lat]); } catch { return; }
    let hit = null;
    for (const c of clusters) { const dx = c.x - xy.x, dy = c.y - xy.y; if (dx * dx + dy * dy <= px * px) { hit = c; break; } }
    if (hit) hit.members.push(p); else clusters.push({ x: xy.x, y: xy.y, members: [p] });
  });
  return clusters;
}
