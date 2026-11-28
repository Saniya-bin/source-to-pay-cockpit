const { seg, eo, eio, eob, lerp } = kit;
// Chips on a grid below the subtitle strip: columns at x 160, 620, 1080, 1540 (300 wide); rows at y 320, 550, 780 (96 tall).
const FLOW_CHIPS = [
  ['sc', 160, 320, 'Spend', 'Spend classifier', 0.4, ''],
  ['tn', 620, 320, 'Tail spend', 'Tail negotiator', 1.0, ''],
  ['mr', 160, 550, 'Price forecast', 'Market reader', 5.9, ''],
  ['ca', 620, 550, 'Should-cost', 'Cost analyst', 6.5, ''],
  ['ow', 1080, 550, 'Negotiate', 'Offer writer', 7.1, ''],
  ['pb', 1540, 550, 'Shared', 'Contract price book', 11.4, ' flow-store'],
  ['cw', 1540, 780, 'Leakage', 'Claim writer', 12.0, ''],
  ['ia', 1080, 780, 'Intake', 'Intake agent', 12.6, ''],
];
const FLOW_EDGES = [
  ['M460 368 H620', '620,368 606,360 606,376', 1.6],
  ['M310 416 V480 H1230 V550', '1230,550 1222,536 1238,536', 7.6],
  ['M460 598 H620', '620,598 606,590 606,606', 6.9],
  ['M920 598 H1080', '1080,598 1066,590 1066,606', 7.5],
  ['M1380 598 H1540', '1540,598 1526,590 1526,606', 11.8],
  ['M1690 646 V780', '1690,780 1682,766 1698,766', 12.4],
  ['M1600 646 V710 H1230 V780', '1230,780 1222,766 1238,766', 13.0],
  ['M920 368 H1880 V828 H1840', '1840,828 1854,820 1854,836', 13.6],
];
kit.scene('flow', {
  init(kit) {
    kit.css('.flow-chip{position:absolute;width:300px;height:96px;box-sizing:border-box;border-radius:14px;background:var(--main);padding:10px 20px;display:flex;flex-direction:column;justify-content:center;gap:2px;box-shadow:0 14px 30px rgba(0,0,0,.35)}' +
      '.flow-store{background:var(--deep);border:2px dashed var(--accent)} .flow-pg{margin:0;font-size:26px;line-height:1.2;color:var(--accent);font-weight:600} .flow-nm{margin:0;font-size:30px;line-height:1.2;font-weight:700;color:var(--second)}' +
      '.flow-art{position:absolute;inset:0;width:100%;height:100%;overflow:visible} .flow-world{position:absolute;inset:0;transform-origin:50% 55%}');
    this.subs = W.subs(kit, 'flow', 'How it fits together', [
      'Behind the pages, seven agents share one workspace.',
      'The forecast feeds should-cost, and should-cost sets the negotiation’s floor.',
      'Agreed prices form the price book that Leakage checks and Intake orders from.',
      'And a person approves anything that leaves the cockpit.',
    ], 0.3, 19.5);
    const lines = FLOW_EDGES.map((e) => '<path class="flow-line" pathLength="1" d="' + e[0] + '" style="fill:none;stroke:var(--soft);stroke-width:4;stroke-dasharray:1;stroke-dashoffset:1;stroke-linejoin:round"/><polygon class="flow-head" points="' + e[1] + '" style="fill:var(--soft);opacity:0"/>').join('');
    const chips = FLOW_CHIPS.map((c) => '<div class="flow-chip flow-' + c[0] + c[6] + '" style="left:' + c[1] + 'px;top:' + c[2] + 'px"><p class="flow-pg">' + c[3] + '</p><p class="flow-nm">' + c[4] + '</p></div>').join('');
    const root = kit.h('<div class="flow-root"><div class="ground tour-ground"></div><div class="flow-world"><svg class="flow-art" viewBox="0 0 1920 1080">' + lines + '</svg>' + chips + '</div>' + this.subs.markup + '</div>');
    kit.stage.append(root);
    this.subs.bind(root);
    const all = (s) => Array.from(kit.stage.querySelectorAll(s));
    this.world = kit.stage.querySelector('.flow-world');
    this.chips = all('.flow-chip');
    this.lines = all('.flow-line');
    this.heads = all('.flow-head');
  },
  render(t) {
    this.world.style.transform = 'scale(' + lerp(1, 1.025, eio(seg(t, 0, 22))).toFixed(4) + ')';
    const glow = seg(t, 16.5, 17.5);
    this.chips.forEach((el, i) => {
      const a = FLOW_CHIPS[i][5], p = seg(t, a, a + 0.5);
      el.style.opacity = eo(p);
      const s = lerp(0.86, 1, eob(p, 1.6)) * (1 + 0.012 * Math.sin((t + i) * 2.1));
      el.style.transform = 'translateY(' + ((1 - eo(p)) * 20).toFixed(1) + 'px) scale(' + s.toFixed(4) + ')';
      el.style.boxShadow = '0 14px 30px rgba(0,0,0,.35), 0 0 0 ' + (glow * 3).toFixed(1) + 'px var(--accent)';
    });
    this.lines.forEach((el, i) => {
      const a = FLOW_EDGES[i][2], p = eio(seg(t, a, a + 0.8));
      el.style.strokeDashoffset = (1 - p).toFixed(4);
      this.heads[i].style.opacity = seg(t, a + 0.7, a + 0.85);
    });
    this.subs.render(t);
  },
});
