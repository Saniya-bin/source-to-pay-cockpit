kit.scene('deal', {
  init(kit) {
    this.tour = W.tour(kit, { cls: 'deal', img: 'negotiate.webp', chapter: 'Lever 2 · Negotiate',
      beats: [{ t: 0, r: [292, 223, 1092, 88] }, { t: 5.3, r: [292, 327, 1092, 199] }, { t: 11, r: [292, 630, 538, 270] }, { t: 16.7, r: [846, 630, 538, 270] }],
      subs: [
        'In Negotiate, each deal has a brief: an anchor, a target and a walk-away,',
        'with a green zone where you want to settle.',
        'We opened at 3.45 cents, the should-cost floor. After four moves, Northboard agreed at 3.94,',
        'worth $722,000 a year, and the price went straight onto the contract.',
      ] });
  },
  render(t) { this.tour.render(t); },
});
