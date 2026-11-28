// The cockpit tour. Every page scene stages its real screenshot through W.tour; nothing here redraws the product.
window.W = {
  // Subtitles: a strip across the top holding the chapter label and the narration, one chunk at a time.
  // Each chunk's share of the time between a and b seconds follows its length.
  subs(kit, cls, chapter, lines, a, b) {
    const w = lines.map((s) => s.split(' ').length + 3), sum = w.reduce((x, y) => x + y, 0);
    let acc = a;
    const times = w.map((n) => { const t0 = acc; acc += (b - a) * n / sum; return [t0, acc]; });
    const markup = '<div class="subs ' + cls + '-subs"><p class="subs-chapter kicker">' + chapter + '</p>' + lines.map((s) => '<p class="sub-line">' + s + '</p>').join('') + '</div>';
    let els = [], chap = null;
    return {
      markup,
      bind(root) { chap = root.querySelector('.subs-chapter'); els = Array.from(root.querySelectorAll('.sub-line')); },
      render(t) {
        const { seg, eo } = kit;
        if (chap) chap.style.opacity = eo(seg(t, -0.2, 0.4));
        els.forEach((el, k) => {
          const t0 = times[k][0], t1 = times[k][1], last = k === els.length - 1;
          const inn = eo(seg(t, t0, t0 + 0.3));
          const out = last ? 1 : 1 - seg(t, t1 - 0.25, t1 - 0.05);
          el.style.opacity = (inn * out).toFixed(3);
          el.style.transform = 'translateY(' + ((1 - inn) * 10).toFixed(1) + 'px)';
        });
      },
    };
  },
  // One page of the cockpit: the screenshot in a window, a camera that eases from panel to panel,
  // a ring with a soft veil on the panel in focus, and the subtitle strip on top.
  // o = { cls, img, chapter, beats: [{ t, r: [x, y, w, h] in the 1440x900 screenshot }], subs: [lines] }
  tour(kit, o) {
    const CX = 960, CY = 452, VW = 1920, VH = 904;
    const fit = (r) => {
      const z = Math.max(0.94, Math.min(2.2, Math.min((VW - 170) / r[2], (VH - 100) / r[3])));
      return { z, cx: r[0] + r[2] / 2, cy: r[1] + r[3] / 2 };
    };
    const keys = o.beats.map((b) => Object.assign({ t: b.t, r: b.r, full: b.r[2] >= 1400 }, fit(b.r)));
    const subs = W.subs(kit, o.cls, o.chapter, o.subs, 0.3, kit.dur - 0.5);
    const root = kit.h('<div class="tour ' + o.cls + '">' +
      '<div class="ground tour-ground"></div>' +
      '<div class="tour-view"><div class="tour-cam ' + o.cls + '-cam"><div class="tour-win"><img class="tour-shot" src="' + kit.assets.url(o.img) + '" alt=""></div><div class="tour-ring ' + o.cls + '-ring"></div></div></div>' +
      subs.markup + '</div>');
    kit.stage.append(root);
    subs.bind(root);
    const cam = root.querySelector('.tour-cam'), ring = root.querySelector('.tour-ring');
    const { seg, eio, eo, lerp } = kit;
    const dur = kit.dur;
    return {
      render(t) {
        let i = 0;
        for (let k = 0; k < keys.length; k++) if (t >= keys[k].t) i = k;
        const a = keys[Math.max(0, i - 1)], b = keys[i], next = keys[i + 1];
        const end = next ? next.t : dur;
        const p = i === 0 ? 1 : eio(seg(t, b.t, b.t + 1.1));
        const drift = 1 + 0.015 * seg(t, b.t + 1.1, end);
        const z = lerp(a.z, b.z, p) * drift, cx = lerp(a.cx, b.cx, p), cy = lerp(a.cy, b.cy, p);
        cam.style.transform = 'translate(' + (CX - cx * z).toFixed(2) + 'px,' + (CY - cy * z).toFixed(2) + 'px) scale(' + z.toFixed(4) + ')';
        const pad = 10;
        ring.style.left = (b.r[0] - pad) + 'px';
        ring.style.top = (b.r[1] - pad) + 'px';
        ring.style.width = (b.r[2] + pad * 2) + 'px';
        ring.style.height = (b.r[3] + pad * 2) + 'px';
        ring.style.borderWidth = (3 / z).toFixed(2) + 'px';
        ring.style.opacity = b.full ? 0 : eo(seg(t, b.t + 0.9, b.t + 1.4)) * (next ? 1 - seg(t, end - 0.4, end) : 1);
        subs.render(t);
      },
    };
  },
};
