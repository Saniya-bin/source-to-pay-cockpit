const { seg, eo, eio, lerp, TextFx } = kit;
kit.scene('end', {
  init(kit) {
    kit.css('.end-shot{position:absolute;left:560px;top:200px;width:1440px;height:900px;border-radius:14px;opacity:.28;transform-origin:50% 50%}' +
      '.end-veil{position:absolute;inset:0;background:linear-gradient(90deg,var(--ground) 36%,color-mix(in srgb,var(--ground) 55%,transparent))}' +
      '.end-line{font-size:120px;max-width:1300px} .end-name{font-size:44px;font-weight:700;color:var(--second)} .end-note{font-size:28px;color:var(--soft);max-width:1100px} .end-rule{width:120px;height:4px;background:var(--accent);border-radius:2px;transform-origin:0 50%}');
    this.subs = W.subs(kit, 'end', 'Closing', [
      'The AI suggests; you decide.',
      'That’s the Source-to-Pay Cockpit, shown here on fictional demo data.',
    ], 0.5, 9.5);
    const root = kit.h('<div class="end-root"><div class="ground tour-ground"></div>' +
      '<img class="end-shot" src="' + kit.assets.url('overview.webp') + '" alt=""><div class="end-veil"></div>' +
      '<div class="words" style="left:140px;top:340px;width:1300px"><h2 class="line end-line">The AI suggests. You decide.</h2><div class="end-rule"></div><p class="end-name">Source-to-Pay Cockpit</p><p class="end-note">Demo on fictional PMI-style data. Supplier replies and invoice checks are simulated.</p></div>' +
      this.subs.markup + '</div>');
    kit.stage.append(root);
    this.subs.bind(root);
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { shot: q('.end-shot'), line: q('.end-line'), rule: q('.end-rule'), name: q('.end-name'), note: q('.end-note') });
  },
  render(t) {
    this.shot.style.transform = 'scale(' + lerp(1.04, 1, eio(seg(t, 0, 16))).toFixed(4) + ')';
    TextFx.fadeFromRight(this.line, t, 0.3);
    this.rule.style.transform = 'scaleX(' + eo(seg(t, 1.6, 2.2)).toFixed(3) + ')';
    this.name.style.opacity = eo(seg(t, 2.0, 2.6));
    this.note.style.opacity = eo(seg(t, 2.8, 3.4));
    this.name.style.transform = 'translateY(' + ((1 - eo(seg(t, 2.0, 2.6))) * 14).toFixed(1) + 'px)';
    this.subs.render(t);
  },
});
