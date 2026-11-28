const { seg, eo, eio, lerp, TextFx } = kit;
kit.scene('open', {
  init(kit) {
    kit.css('.open-shot{position:absolute;left:600px;top:200px;width:1440px;height:900px;border-radius:14px;box-shadow:0 30px 80px rgba(0,0,0,.5);transform-origin:40% 40%}' +
      '.open-veil{position:absolute;inset:0;background:linear-gradient(90deg,var(--ground) 32%,color-mix(in srgb,var(--ground) 62%,transparent) 62%,color-mix(in srgb,var(--ground) 25%,transparent))}' +
      '.open-title{font-size:132px;max-width:1200px} .open-sub{color:var(--soft);max-width:1000px} .open-rule{width:120px;height:4px;background:var(--accent);border-radius:2px;transform-origin:0 50%}');
    this.subs = W.subs(kit, 'open', 'Introduction', [
      'Welcome to the Source-to-Pay Cockpit, shown on PMI-style demo data.',
      'Here the agents run on their built-in rules, and supplier replies are simulated.',
    ], 0.3, 9.5);
    const root = kit.h('<div class="open-root"><div class="ground tour-ground"></div>' +
      '<img class="open-shot" src="' + kit.assets.url('overview.webp') + '" alt="">' +
      '<div class="open-veil"></div>' +
      '<div class="words open-words" style="left:140px;top:330px;width:1240px"><p class="kicker open-kick">Procurement · demo tour</p><h1 class="line open-title">Source-to-Pay Cockpit</h1><div class="open-rule"></div><p class="sub open-sub">A five-minute tour of every page, on PMI-style demo data</p></div>' +
      this.subs.markup + '</div>');
    kit.stage.append(root);
    this.subs.bind(root);
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { shot: q('.open-shot'), kick: q('.open-kick'), title: q('.open-title'), rule: q('.open-rule'), sub: q('.open-sub') });
  },
  render(t) {
    const push = eio(seg(t, 0, 10));
    this.shot.style.transform = 'translateX(' + lerp(0, -40, push).toFixed(1) + 'px) scale(' + lerp(1, 1.05, push).toFixed(4) + ')';
    this.kick.style.opacity = eo(seg(t, -0.5, 0.2));
    TextFx.fadeFromRight(this.title, t, -0.45);
    this.rule.style.transform = 'scaleX(' + eo(seg(t, 0.9, 1.6)).toFixed(3) + ')';
    this.sub.style.opacity = eo(seg(t, 1.4, 2.1));
    this.sub.style.transform = 'translateY(' + ((1 - eo(seg(t, 1.4, 2.1))) * 16).toFixed(1) + 'px)';
    this.subs.render(t);
  },
});
