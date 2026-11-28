const { seg, eo, eio, lerp } = kit;
// Microsoft Teams, drawn as a plain chat-app window: an illustration of the proposed app, not a screenshot of Teams.
// The cockpit opens as the S2P Cockpit app from the left bar (its package is ready today), then come an approval card and a question in chat.
// The window is 1600 x 816 at (160, 212) on the stage. Inside it, the rail and top bar use window pixels;
// each view starts below the top bar at (84, 60) and uses its own pixels.
const TM_ICON = {
  bell: '<path d="M15 5.5a6.5 6.5 0 0 0-6.5 6.5v5L6 20.5h18L21.5 17v-5A6.5 6.5 0 0 0 15 5.5zM12 23.5a3 3 0 0 0 6 0"/>',
  chat: '<path d="M6 7h18a2.5 2.5 0 0 1 2.5 2.5v10A2.5 2.5 0 0 1 24 22H13l-5.5 4.5V22H6a2.5 2.5 0 0 1-2.5-2.5v-10A2.5 2.5 0 0 1 6 7z"/>',
  team: '<circle cx="11.5" cy="10" r="4"/><path d="M4 24c0-4.5 3.2-7 7.5-7s7.5 2.5 7.5 7"/><circle cx="21.5" cy="11" r="3.2"/><path d="M21 17c3.5 0 6 2 6 6"/>',
  cal: '<rect x="5" y="7" width="20" height="18" rx="2.5"/><path d="M5 12.5h20M10.5 4.5v5M19.5 4.5v5"/>',
  search: '<circle cx="13" cy="13" r="7.5"/><path d="M19 19l6 6"/>',
  app: '<rect x="4" y="4" width="22" height="22" rx="5.5" fill="currentColor" stroke="none"/><path d="M18.6 10.6c-.8-1-2-1.5-3.5-1.5-2 0-3.3 1-3.3 2.4 0 3.4 7 1.8 7 5.5 0 1.5-1.5 2.7-3.6 2.7-1.6 0-3-.6-3.9-1.8" stroke="#1E2633" stroke-width="2.2"/>',
};
const TM_RAIL = [['bell', 'Activity'], ['chat', 'Chat'], ['team', 'Teams'], ['cal', 'Calendar'], ['app', 'S2P Cockpit']];
// The pointer: [time, x, y, opacity] in window pixels, eased between keys; clicks land at TM_CLICKS.
const TM_CUR = [[4.2, 980, 560, 0], [4.5, 980, 560, 1], [5.15, 42, 428, 1], [6.2, 300, 520, 1], [6.6, 300, 520, 0],
  [10.4, 300, 430, 0], [10.6, 300, 430, 1], [11.05, 42, 192, 1], [13.0, 330, 430, 1], [14.6, 360, 440, 1], [15.6, 612, 404, 1], [16.8, 720, 480, 1], [17.2, 720, 480, 0]];
const TM_CLICKS = [5.25, 11.15, 15.75];
// Focus rings with a soft veil, in window pixels: [from, to, x, y, w, h].
const TM_RINGS = [[6.2, 10.9, 92, 158, 1500, 650], [12.3, 17.45, 464, 144, 780, 352], [20.3, 24.5, 464, 504, 1110, 224]];
const TM_ASK = 'Where are we with Northboard?';
const tmIcon = (k, cls) => '<svg class="' + cls + '" viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + TM_ICON[k] + '</svg>';
kit.scene('teams', {
  init(kit) {
    kit.css('.tm-win{position:absolute;left:160px;top:212px;width:1600px;height:816px;border-radius:18px;overflow:hidden;background:#F6F7F9;color:#1B2430;box-shadow:0 30px 80px rgba(0,0,0,.45);transform-origin:50% 50%;font-family:var(--sans,system-ui,sans-serif)}' +
      '.tm-win *{box-sizing:border-box} .tm-win p{margin:0} .tm-a{position:absolute}' +
      '.tm-rail{position:absolute;left:0;top:0;width:84px;height:816px;background:#1E2633}' +
      '.tm-app{position:absolute;left:0;width:84px;height:76px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;color:#9AA6B8;font-size:13px}' +
      '.tm-ico{width:30px;height:30px} .tm-bar{position:absolute;left:0;width:4px;height:52px;border-radius:0 3px 3px 0;background:#8DB0F5}' +
      '.tm-top{position:absolute;left:84px;top:0;width:1516px;height:60px;background:#EBEEF3;border-bottom:1px solid #DCE1E9}' +
      '.tm-search{position:absolute;left:476px;top:12px;width:560px;height:36px;border-radius:10px;background:#FFFFFF;border:1px solid #D3DAE4;color:#7A8594;font-size:18px;line-height:34px;padding-left:44px}' +
      '.tm-search .tm-ico{position:absolute;left:12px;top:7px;width:20px;height:20px}' +
      '.tm-me{position:absolute;left:1456px;top:12px;width:36px;height:36px;border-radius:50%;background:#C9D6EE;color:#1E3A6E;font-size:17px;font-weight:700;text-align:center;line-height:36px}' +
      '.tm-view{position:absolute;left:84px;top:60px;width:1516px;height:756px}' +
      '.tm-head{position:absolute;left:0;top:0;width:1516px;height:90px;background:#FFFFFF;border-bottom:1px solid #E3E7EE}' +
      '.tm-tile{position:absolute;width:48px;height:48px;border-radius:10px;background:#3B6FD8;color:#FFFFFF;font-size:22px;font-weight:700;text-align:center;line-height:48px}' +
      '.tm-tab{position:absolute;top:34px;height:56px;font-size:20px;line-height:28px;color:#4A5563;white-space:nowrap}' +
      '.tm-ul{position:absolute;left:0;right:0;bottom:0;height:3px;border-radius:2px;background:#3B6FD8}' +
      '.tm-post{position:absolute;left:32px;width:980px;height:116px;background:#FFFFFF;border:1px solid #E3E7EE;border-radius:12px}' +
      '.tm-av{position:absolute;border-radius:50%;text-align:center;font-weight:700;color:#2B3442}' +
      '.tm-name{position:absolute;font-size:18px;font-weight:700} .tm-time{position:absolute;font-size:15px;color:#7A8594} .tm-text{position:absolute;font-size:18px;color:#2B3442}' +
      '.tm-shot{position:absolute;left:16px;top:106px;width:1484px;height:634px;object-fit:cover;object-position:top;border-radius:10px;border:1px solid #E3E7EE}' +
      '.tm-badge{position:absolute;height:36px;padding:0 16px 0 34px;border-radius:18px;font-size:17px;font-weight:600;line-height:34px;white-space:nowrap}' +
      '.tm-badge:before{content:"";position:absolute;left:15px;top:13px;width:9px;height:9px;border-radius:50%;background:currentColor}' +
      '.tm-now{background:#DDF3E4;color:#1F7A44;border:1px solid #9AD7B0} .tm-next{background:#FCEFD6;color:#8A5A00;border:1px solid #E9C27A}' +
      '.tm-list{position:absolute;left:0;top:0;width:360px;height:756px;background:#F1F3F7;border-right:1px solid #E1E6EE}' +
      '.tm-item{position:absolute;left:12px;width:336px;height:68px;border-radius:10px}' +
      '.tm-iname{position:absolute;left:68px;top:11px;font-size:18px;font-weight:600} .tm-iprev{position:absolute;left:68px;top:38px;width:256px;font-size:15.5px;color:#66717F;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.tm-bot{position:absolute;border-radius:9px;background:#17406F;color:#FFFFFF;font-weight:700;text-align:center}' +
      '.tm-conv{position:absolute;left:360px;top:0;width:1156px;height:756px}' +
      '.tm-chead{position:absolute;left:0;top:0;width:1156px;height:64px;background:#FFFFFF;border-bottom:1px solid #E3E7EE}' +
      '.tm-pill{position:absolute;padding:1px 8px;border-radius:6px;background:#E7ECF5;color:#44506A;font-size:14px;font-weight:600}' +
      '.tm-card{position:absolute;left:72px;top:120px;width:720px;height:308px;background:#FFFFFF;border:1px solid #DCE2EB;border-radius:12px;box-shadow:0 2px 8px rgba(20,30,50,.06);overflow:hidden}' +
      '.tm-acc{position:absolute;left:0;top:0;width:6px;height:308px;background:#3B6FD8}' +
      '.tm-lab{position:absolute;font-size:16px;color:#66717F} .tm-val{position:absolute;font-size:19px;font-weight:600}' +
      '.tm-btn{position:absolute;top:200px;height:44px;border-radius:8px;font-size:18px;font-weight:600;line-height:42px;text-align:center;background:#FFFFFF;border:1px solid #C9D2DF;color:#1B2430}' +
      '.tm-go{background:#2F64D6;border-color:#2F64D6;color:#FFFFFF} .tm-ok{background:#1F8A4C;border-color:#1F8A4C;color:#FFFFFF}' +
      '.tm-link{position:absolute;font-size:17px;font-weight:600;color:#2F64D6}' +
      '.tm-done{position:absolute;left:30px;top:262px;font-size:16px;font-weight:600;color:#1F7A44}' +
      '.tm-mine{position:absolute;right:28px;top:452px;padding:12px 18px;border-radius:12px;background:#DCE6F8;font-size:20px;white-space:nowrap}' +
      '.tm-dots{position:absolute;left:72px;top:520px;width:76px;height:40px;border-radius:12px;background:#FFFFFF;border:1px solid #DCE2EB}' +
      '.tm-dot{position:absolute;top:16px;width:8px;height:8px;border-radius:50%;background:#8A94A3}' +
      '.tm-reply{position:absolute;left:72px;top:520px;width:720px;padding:16px 20px;border-radius:12px;background:#FFFFFF;border:1px solid #DCE2EB;font-size:19px;line-height:1.45}' +
      '.tm-open{display:inline-block;margin-top:12px;height:36px;padding:0 14px;border-radius:8px;border:1px solid #2F64D6;color:#2F64D6;font-size:16px;font-weight:600;line-height:34px}' +
      '.tm-compose{position:absolute;left:28px;top:684px;width:1100px;height:52px;border-radius:10px;background:#FFFFFF;border:1px solid #D3DAE4;font-size:18px;line-height:50px;padding-left:18px}' +
      '.tm-hold{color:#8A94A3} .tm-typed{position:absolute;left:18px;top:0;color:#1B2430;white-space:nowrap} .tm-caret{display:inline-block;width:2px;height:22px;margin-left:2px;background:#2F64D6;vertical-align:-4px}' +
      '.tm-ring{position:absolute;border:3px solid var(--accent);border-radius:14px;box-shadow:0 0 0 4000px rgba(11,29,51,.28)}' +
      '.tm-cur{position:absolute;left:0;top:0;width:30px;height:30px} .tm-ripple{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;border:3px solid var(--accent)}');
    this.subs = W.subs(kit, 'teams', 'Microsoft Teams · Illustration', [
      'The cockpit can also work inside Microsoft Teams, where buyers already are.',
      'Today it can open as a Teams tab, once PMI’s Teams admin allows the app.',
      'Next, approval cards: an agreed price arrives in chat, and the buyer approves or rejects it.',
      'Later, buyers can ask the cockpit in chat. A person still approves what goes out.',
    ], 0.3, 23.5);
    const rail = TM_RAIL.map((r, i) => '<div class="tm-app tm-app' + i + '" style="top:' + (72 + i * 80) + 'px">' + tmIcon(r[0], 'tm-ico') + '<span>' + r[1] + '</span></div>').join('');
    const post = (top, av, bg, name, time, text) => '<div class="tm-post" style="top:' + top + 'px"><div class="tm-av" style="left:20px;top:20px;width:40px;height:40px;line-height:40px;font-size:15px;background:' + bg + '">' + av + '</div>' +
      '<p class="tm-name" style="left:76px;top:16px">' + name + '</p><p class="tm-time" style="left:' + (86 + name.length * 9.6) + 'px;top:19px">' + time + '</p><p class="tm-text" style="left:76px;top:52px">' + text + '</p></div>';
    const item = (top, on, avatar, name, prev) => '<div class="tm-item" style="top:' + top + 'px;' + (on ? 'background:#E2E9F6' : '') + '">' + avatar + '<p class="tm-iname">' + name + '</p><p class="tm-iprev">' + prev + '</p></div>';
    const roundAv = (txt, bg) => '<div class="tm-av" style="left:12px;top:12px;width:44px;height:44px;line-height:44px;font-size:15px;background:' + bg + '">' + txt + '</div>';
    const viewA = '<div class="tm-view tm-va"><div class="tm-head"><div class="tm-tile" style="left:32px;top:21px">P</div>' +
      '<p class="tm-a" style="left:96px;top:18px;font-size:24px;font-weight:700">Procurement</p><p class="tm-a" style="left:96px;top:52px;font-size:18px;color:#5B6675">General</p>' +
      '<div class="tm-tab" style="left:316px;color:#1B2430;font-weight:600">Posts<i class="tm-ul"></i></div><div class="tm-tab" style="left:406px">Files</div></div>' +
      '<div class="tm-posts">' + post(118, 'CT', '#F2C9A0', 'Category team', '09:12', 'Tail spend asks for this week are ready for review.') +
      post(254, 'FI', '#C9E3D3', 'Finance', '10:05', 'Month-end: please confirm open claims by Friday.') + '</div></div>';
    const viewP = '<div class="tm-view tm-vp"><div class="tm-head"><div class="tm-tile" style="left:32px;top:21px;background:#17406F">S</div>' +
      '<p class="tm-a" style="left:96px;top:18px;font-size:24px;font-weight:700">S2P Cockpit</p><p class="tm-a" style="left:96px;top:52px;font-size:18px;color:#5B6675">App</p>' +
      '<div class="tm-tab" style="left:316px;color:#1B2430;font-weight:600">Cockpit<i class="tm-ul"></i></div><div class="tm-tab" style="left:420px">About</div>' +
      '<div class="tm-badge tm-now tm-b0" style="right:28px;top:27px">Available now</div></div>' +
      '<img class="tm-shot" src="' + kit.assets.url('overview.webp') + '" alt=""></div>';
    const viewB = '<div class="tm-view tm-vb"><div class="tm-list"><p class="tm-a" style="left:24px;top:22px;font-size:24px;font-weight:700">Chat</p>' +
      item(70, true, '<div class="tm-bot" style="left:12px;top:12px;width:44px;height:44px;line-height:44px;font-size:16px">SC</div>', 'Cockpit', 'Approval needed: Northboard') +
      item(146, false, roundAv('CT', '#F2C9A0'), 'Category team', 'Monday: tail spend asks') +
      item(222, false, roundAv('FI', '#C9E3D3'), 'Finance', 'Month-end checklist') + '</div>' +
      '<div class="tm-conv"><div class="tm-chead"><div class="tm-bot" style="left:28px;top:14px;width:36px;height:36px;line-height:36px;font-size:14px">SC</div>' +
      '<p class="tm-a" style="left:76px;top:16px;font-size:22px;font-weight:700">Cockpit</p><span class="tm-pill" style="left:172px;top:21px">App</span>' +
      '<div class="tm-badge tm-next tm-b1" style="right:24px;top:14px">Phases 2–4</div><div class="tm-badge tm-next tm-b2" style="right:24px;top:14px">Phase 3 onwards</div></div>' +
      '<div class="tm-sender"><div class="tm-bot" style="left:28px;top:88px;width:32px;height:32px;line-height:32px;font-size:12px">SC</div>' +
      '<p class="tm-a" style="left:72px;top:92px;font-size:16px;font-weight:600">Cockpit</p><p class="tm-a" style="left:142px;top:93px;font-size:15px;color:#7A8594">10:42</p></div>' +
      '<div class="tm-card"><div class="tm-acc"></div><p class="tm-a" style="left:30px;top:22px;font-size:23px;font-weight:700">Approval needed: publish an agreed price</p>' +
      '<p class="tm-lab" style="left:30px;top:70px">Supplier</p><p class="tm-val" style="left:30px;top:94px">Northboard</p>' +
      '<p class="tm-lab" style="left:380px;top:70px">Value</p><p class="tm-val" style="left:380px;top:94px">$722k a year</p>' +
      '<p class="tm-lab" style="left:30px;top:132px">New price</p><p class="tm-val" style="left:30px;top:156px">3.94¢ a stick, was 4.10¢</p>' +
      '<p class="tm-lab" style="left:380px;top:132px">Goes to</p><p class="tm-val" style="left:380px;top:156px">Coupa contract</p>' +
      '<div class="tm-btn tm-go" style="left:30px;width:132px">Approve</div><div class="tm-btn tm-ok" style="left:30px;width:132px">Approved ✓</div>' +
      '<div class="tm-btn tm-edit" style="left:174px;width:92px">Edit</div><div class="tm-btn tm-rej" style="left:278px;width:104px">Reject</div>' +
      '<p class="tm-link" style="left:520px;top:211px">Open in cockpit ↗</p>' +
      '<p class="tm-done">✓ Approved by you · recorded in the audit log</p></div>' +
      '<div class="tm-mine">' + TM_ASK + '</div>' +
      '<div class="tm-dots"><i class="tm-dot" style="left:18px"></i><i class="tm-dot" style="left:34px"></i><i class="tm-dot" style="left:50px"></i></div>' +
      '<div class="tm-replyset"><div class="tm-bot" style="left:28px;top:520px;width:32px;height:32px;line-height:32px;font-size:12px">SC</div>' +
      '<div class="tm-reply">Northboard agreed at 3.94¢ a stick after four rounds, worth $722k a year. The new price is approved and on its way to Coupa.<br><span class="tm-open">Open in cockpit</span></div></div>' +
      '<div class="tm-compose"><span class="tm-hold">Type a message</span><span class="tm-typed"><span class="tm-tx"></span><i class="tm-caret"></i></span></div></div></div>';
    const root = kit.h('<div class="teams-root"><div class="ground tour-ground"></div><div class="tm-win">' +
      '<div class="tm-rail">' + rail + '<i class="tm-bar"></i></div>' +
      '<div class="tm-top"><div class="tm-search">' + tmIcon('search', 'tm-ico') + 'Search</div><div class="tm-me">B</div></div>' +
      viewA + viewP + viewB + '<div class="tm-ring"></div><i class="tm-ripple"></i>' +
      '<svg class="tm-cur" viewBox="0 0 24 24"><path d="M4 2.5v17.2l4.6-4.4 3 6.6 3-1.4-3-6.4h6.3z" fill="#FFFFFF" stroke="#111827" stroke-width="1.4" stroke-linejoin="round"/></svg>' +
      '</div>' + this.subs.markup + '</div>');
    kit.stage.append(root);
    this.subs.bind(root);
    const q = (s) => root.querySelector(s);
    Object.assign(this, {
      win: q('.tm-win'), va: q('.tm-va'), vp: q('.tm-vp'), vb: q('.tm-vb'), bar: q('.tm-bar'), chatApp: q('.tm-app1'), teamApp: q('.tm-app2'), appApp: q('.tm-app4'),
      shot: q('.tm-shot'),
      b0: q('.tm-b0'), b1: q('.tm-b1'), b2: q('.tm-b2'), sender: q('.tm-sender'), card: q('.tm-card'), go: q('.tm-go'), ok: q('.tm-ok'),
      edit: q('.tm-edit'), rej: q('.tm-rej'), done: q('.tm-done'), mine: q('.tm-mine'), dots: q('.tm-dots'), dot: Array.from(root.querySelectorAll('.tm-dot')),
      reply: q('.tm-replyset'), hold: q('.tm-hold'), typed: q('.tm-typed'), tx: q('.tm-tx'), caret: q('.tm-caret'),
      ring: q('.tm-ring'), ripple: q('.tm-ripple'), cur: q('.tm-cur'),
    });
  },
  render(t) {
    const fade = (el, v) => { el.style.opacity = v.toFixed(3); };
    const rise = (el, p, d) => { el.style.opacity = p.toFixed(3); el.style.transform = 'translateY(' + ((1 - p) * d).toFixed(1) + 'px)'; };
    // The window settles in, then drifts very slightly closer.
    const inn = eo(seg(t, 0, 0.9));
    this.win.style.opacity = eo(seg(t, 0, 0.6)).toFixed(3);
    this.win.style.transform = 'scale(' + (lerp(0.965, 1, inn) * (1 + 0.012 * seg(t, 1, 24))).toFixed(4) + ')';
    // The app: the pointer opens S2P Cockpit from the left bar, and its Cockpit tab shows the cockpit.
    const app = eo(seg(t, 5.35, 5.7)), sw = eio(seg(t, 11.2, 11.6));
    fade(this.va, 1 - app);
    fade(this.vp, app * (1 - sw));
    fade(this.vb, sw);
    rise(this.shot, eo(seg(t, 5.45, 6.0)), 18);
    fade(this.b0, eo(seg(t, 6.0, 6.4)));
    // The left bar follows the clicks: Teams, then the app, then Chat.
    const bar = t < 8 ? lerp(232, 392, eio(seg(t, 5.25, 5.5))) : lerp(392, 152, eio(seg(t, 11.15, 11.45)));
    this.bar.style.top = (bar + 12).toFixed(1) + 'px';
    this.teamApp.style.color = t < 5.3 ? '#FFFFFF' : '#9AA6B8';
    this.appApp.style.color = t >= 5.3 && t < 11.3 ? '#FFFFFF' : '#9AA6B8';
    this.chatApp.style.color = t >= 11.3 ? '#FFFFFF' : '#9AA6B8';
    fade(this.b1, eo(seg(t, 12.0, 12.4)) * (1 - seg(t, 17.4, 17.6)));
    fade(this.b2, eo(seg(t, 17.6, 18.0)));
    const card = eo(seg(t, 11.7, 12.2));
    rise(this.sender, card, 24);
    rise(this.card, card, 24);
    // The approval: a press, then the button turns green and the other choices step back.
    const press = seg(t, 15.75, 15.85) * (1 - seg(t, 15.85, 16.0));
    const ok = eo(seg(t, 15.85, 16.05));
    this.go.style.transform = this.ok.style.transform = 'scale(' + (1 - 0.05 * press).toFixed(3) + ')';
    fade(this.ok, ok);
    fade(this.edit, lerp(1, 0.35, ok));
    fade(this.rej, lerp(1, 0.35, ok));
    rise(this.done, eo(seg(t, 16.2, 16.6)), 8);
    // The question is typed, sent, and answered.
    const typing = seg(t, 17.7, 18.6), sent = t >= 18.7;
    this.tx.textContent = sent ? '' : TM_ASK.slice(0, Math.round(TM_ASK.length * typing));
    fade(this.hold, t < 17.7 || sent ? 1 : 0);
    fade(this.typed, t >= 17.7 && !sent ? 1 : 0);
    fade(this.caret, Math.floor(t * 3) % 2 === 0 || (t > 17.7 && t < 18.7) ? 1 : 0);
    rise(this.mine, eo(seg(t, 18.7, 19.0)), 14);
    fade(this.dots, eo(seg(t, 19.1, 19.3)) * (1 - seg(t, 19.8, 19.95)));
    this.dot.forEach((d, k) => { d.style.transform = 'translateY(' + (-4 * Math.max(0, Math.sin((t * 5 - k * 0.33) * Math.PI))).toFixed(1) + 'px)'; });
    rise(this.reply, eo(seg(t, 19.9, 20.3)), 14);
    // Focus rings.
    let rr = null, ro = 0;
    for (const r of TM_RINGS) { const o = eo(seg(t, r[0], r[0] + 0.45)) * (1 - seg(t, r[1] - 0.3, r[1])); if (o > ro) { ro = o; rr = r; } }
    this.ring.style.opacity = ro.toFixed(3);
    if (rr) Object.assign(this.ring.style, { left: (rr[2] - 8) + 'px', top: (rr[3] - 8) + 'px', width: (rr[4] + 16) + 'px', height: (rr[5] + 16) + 'px' });
    // The pointer and its clicks.
    let i = 0;
    for (let k = 0; k < TM_CUR.length; k++) if (t >= TM_CUR[k][0]) i = k;
    const a = TM_CUR[i], b = TM_CUR[Math.min(i + 1, TM_CUR.length - 1)];
    const p = b === a ? 1 : eio(seg(t, a[0], b[0]));
    const cx = lerp(a[1], b[1], p), cy = lerp(a[2], b[2], p);
    this.cur.style.transform = 'translate(' + (cx - 4).toFixed(1) + 'px,' + (cy - 3).toFixed(1) + 'px)';
    this.cur.style.opacity = (t < TM_CUR[0][0] ? 0 : lerp(a[3], b[3], p)).toFixed(3);
    let rp = 0;
    for (const c of TM_CLICKS) if (t >= c && t < c + 0.5) rp = (t - c) / 0.5;
    this.ripple.style.left = cx.toFixed(1) + 'px';
    this.ripple.style.top = cy.toFixed(1) + 'px';
    this.ripple.style.opacity = rp ? (0.8 * (1 - rp)).toFixed(3) : '0';
    this.ripple.style.transform = 'scale(' + (0.4 + 0.8 * rp).toFixed(3) + ')';
    this.subs.render(t);
  },
});
