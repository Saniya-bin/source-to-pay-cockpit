kit.scene('tail', {
  init(kit) {
    this.tour = W.tour(kit, { cls: 'tail', img: 'tail.webp', chapter: 'Lever 1 · Tail spend',
      beats: [{ t: 0, r: [292, 223, 1092, 106] }, { t: 6, r: [292, 393, 353, 296] }, { t: 12, r: [661, 393, 353, 296] }, { t: 18, r: [292, 223, 1092, 106] }],
      subs: [
        'Tail spend covers 12 small suppliers that no buyer has time to negotiate.',
        'The agent prepares the asks, a discount or a move to a preferred contract,',
        'and a buyer approves every email before it goes out.',
        'When replies come in, counter-offers can be accepted.',
        'Savings only count once agreed: about $10,000 a year so far.',
      ] });
  },
  render(t) { this.tour.render(t); },
});
