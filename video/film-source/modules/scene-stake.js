kit.scene('stake', {
  init(kit) {
    this.tour = W.tour(kit, { cls: 'stake', img: 'overview.webp', chapter: 'Overview · Value at stake',
      beats: [{ t: 0, r: [0, 0, 1440, 900] }, { t: 6, r: [292, 249, 1092, 338] }, { t: 12.5, r: [292, 603, 1092, 106] }, { t: 18, r: [292, 725, 630, 175] }],
      subs: [
        'This is Value at stake, the home page.',
        'For each of the four levers, it sets a peer benchmark next to what this workspace has actually captured.',
        'After one working session, that’s $10,000 from tail spend, $722,000 from should-cost',
        'and $105,000 recovered from leakage.',
      ] });
  },
  render(t) { this.tour.render(t); },
});
