// MK-P3D PR 3: the map probe. Not shipped: it is read by tools/map-probe/probe.py and evaluated in the page of a
// served copy of the app (the CSP forbids pasting it, so the driver sends it through the DevTools Runtime.evaluate,
// which the CSP does not apply to). It drives js/map.js and dumps what a split must not change: the style's layer
// order, each layer's layout and paint hash, source ids and feature counts, the order of map.on calls, the controller
// keys and the export names. The digest cannot see this: the layers are drawn on a canvas.
// Run it through `python3 tools/map-probe/probe.py BEFORE_URL AFTER_URL` (see tools/map-probe/README.md).

export async function runMapProbe(mode, fixtures) {
  const out = { mode, errors: [], onLog: [], onByStep: {}, steps: {} };
  let step = 'init', quiet = false;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(16); };
  const stable = (v) => JSON.stringify(v, (k, x) => (x && typeof x === 'object' && !Array.isArray(x)) ? Object.fromEntries(Object.keys(x).sort().map((q) => [q, x[q]])) : x);
  window.addEventListener('error', (e) => out.errors.push('error: ' + String(e.message).slice(0, 160)));
  window.addEventListener('unhandledrejection', (e) => out.errors.push('rejection: ' + String(e.reason && e.reason.message || e.reason).slice(0, 160)));

  // Log every map.on / map.once in call order. The library is installed by js/map.js itself, so wrap it as it lands.
  let installed = null;
  Object.defineProperty(window, 'maplibregl', {
    configurable: true,
    get() { return installed; },
    set(lib) {
      installed = lib;
      const P = lib && lib.Map && lib.Map.prototype;
      if (!P || P.__probed) return;
      P.__probed = true;
      for (const name of ['on', 'once']) {
        const orig = P[name];
        P[name] = function (type, a, b) {
          const layer = typeof a === 'string' ? a : (Array.isArray(a) ? a.join('+') : '');
          if (layer || !quiet) {
            const line = name + ' ' + type + (layer ? ' @' + layer : '');
            if (step === 'init' && !layer) out.onLog.push(line); else (out.onByStep[step === 'init' ? 'init-layers' : step] = out.onByStep[step === 'init' ? 'init-layers' : step] || []).push(line);
          }
          return orig.apply(this, arguments);
        };
      }
    },
  });

  const box = document.createElement('div');
  box.id = 'probe-box';
  box.style.cssText = 'position:fixed;left:0;top:0;width:375px;height:600px;z-index:1';
  document.body.append(box);

  const mod = await import('/js/map.js');
  out.exports = Object.keys(mod).sort();
  const withTimeout = (p, ms, what) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout ' + what)), ms))]);

  const snapshot = (map, label) => {
    const st = map.getStyle();
    const layers = (st.layers || []).map((l) => l.id);
    const lh = {};
    for (const l of st.layers || []) lh[l.id] = hash(stable([l.type, l.source || '', l['source-layer'] || '', l.minzoom, l.maxzoom, l.filter || null, l.layout || null, l.paint || null]));
    const sources = {};
    for (const id of Object.keys(st.sources || {}).sort()) {
      const s = map.getSource(id);
      let n = null;
      try { const d = s && s.serialize ? s.serialize().data : null; if (d && typeof d === 'object') n = (d.features || []).length; else if (typeof d === 'string') n = 'url'; } catch (e) { n = 'err'; }
      sources[id] = { type: st.sources[id].type, features: n };
    }
    out.steps[label] = { layers, layerHash: lh, sources, zoom: +map.getZoom().toFixed(3), center: map.getCenter().toArray().map((x) => +x.toFixed(4)) };
  };

  const settle = async (map, ms = 1200) => { quiet = true; await wait(ms); try { await withTimeout(new Promise((r) => (map.loaded() ? r() : map.once('idle', r))), 4000, 'idle'); } catch (e) { /* tiles are blocked: loaded() may never be true */ }
    quiet = false; };

  if (mode === 'full' || mode === 'embed' || mode === 'cluster') {
    const embed = mode !== 'full';
    const opts = mode === 'full'
      ? { center: { lng: 100.5, lat: 13.75 }, zoom: 10 }
      : { places: fixtures.places, numbered: mode === 'embed', cluster: mode === 'cluster', center: { lng: 100.5, lat: 13.75 }, zoom: 10, styleToggle: true, onPick: () => {}, onOpen: () => {} };
    const ctl = await withTimeout(mod.initMap(box, opts), 20000, 'initMap');
    out.onAfterInit = out.onLog.length;
    out.controllerKeys = Object.keys(ctl);
    const map = ctl.map;
    await settle(map);
    snapshot(map, 'start');
    // The fixed toggle order. Each toggle is awaited, then the view settles before the next.
    const seq = [['setSatellite', true], ['setBorders', true], ['setHospitals', true], ['setAtms', true], ['setWeather', true],
      ['setTrails', true], ['setBike', true], ['setScenic', true], ['setWalkRoute', fixtures.walk], ['setBus', true], ['setFerries', true]];
    for (const [fn, arg] of seq) {
      if (typeof ctl[fn] !== 'function') { out.steps[fn] = { missing: true }; continue; }
      step = fn;
      try { await withTimeout(Promise.resolve(ctl[fn](arg)), 12000, fn); } catch (e) { out.errors.push(fn + ': ' + String(e.message).slice(0, 120)); }
      await settle(map, 900);
      snapshot(map, fn);
    }
    if (embed) {
      ctl.setColorMode('category'); await wait(300);
      ctl.setSelected(fixtures.places[2].id); await wait(200);
      out.markers = {
        count: box.querySelectorAll('[data-place-id]').length,
        selected: box.querySelectorAll('.mk-pin-selected').length,
        html: hash(Array.from(box.querySelectorAll('.maplibregl-marker')).map((m) => m.className + '|' + m.textContent + '|' + (m.getAttribute('style') || '').replace(/translate\([^)]*\)/g, '')).join('\n')),
      };
    } else {
      ctl.setRouteLegs(fixtures.legs); await wait(300);
      ctl.setWayback(fixtures.legs[0].from, fixtures.legs[0].to); await wait(300);
      ctl.setMyStay({ lng: 100.52, lat: 13.76 }); await wait(200);
      snapshot(map, 'overlays');
      out.markers = { dom: hash(Array.from(box.querySelectorAll('.maplibregl-marker')).map((m) => m.className).join('\n')) };
    }
    out.ownKeysOfMapEvents = Object.keys(map._listeners || {}).sort().map((k) => k + ':' + map._listeners[k].length);
    ctl.dispose();
  } else if (mode === 'weather') {
    const ctl = await withTimeout(mod.initWeatherMap(box, {}), 20000, 'initWeatherMap');
    out.controllerKeys = Object.keys(ctl || {});
    const map = ctl && ctl.map;
    if (map) { await settle(map); snapshot(map, 'start'); }
    if (ctl && ctl.dispose) ctl.dispose();
  } else if (mode === 'visit') {
    const ctl = await withTimeout(mod.initVisitMap(box, fixtures.visits), 20000, 'initVisitMap');
    out.controllerKeys = Object.keys(ctl || {});
    const map = ctl && ctl.map;
    if (map) { await settle(map); snapshot(map, 'start'); }
    if (ctl && ctl.dispose) ctl.dispose();
  }
  for (const k of Object.keys(out.onByStep)) if (k !== 'init-layers') out.onByStep[k].sort();
  return out;
}
