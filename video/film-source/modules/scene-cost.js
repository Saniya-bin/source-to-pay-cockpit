kit.scene('cost', {
  init(kit) {
    this.tour = W.tour(kit, { cls: 'cost', img: 'should-cost.webp', chapter: 'Lever 2 · Should-cost',
      beats: [{ t: 0, r: [292, 201, 1092, 242] }, { t: 5.2, r: [292, 337, 1092, 106] }, { t: 10.9, r: [292, 459, 723, 441] }, { t: 16.1, r: [900, 201, 484, 120] }],
      subs: [
        'Should-cost builds what an item ought to cost from its drivers, never from the supplier’s quote.',
        'Northboard quotes 4.1 cents a stick; the drivers justify 3.45.',
        'That gap is worth $2.9 million a year, and “Use as target” sends it to the negotiation.',
      ] });
  },
  render(t) { this.tour.render(t); },
});
