kit.scene('leak', {
  init(kit) {
    this.tour = W.tour(kit, { cls: 'leak', img: 'leakage.webp', chapter: 'Lever 3 · Leakage',
      beats: [{ t: 0, r: [292, 223, 1092, 106] }, { t: 6.5, r: [292, 345, 630, 270] }, { t: 13, r: [938, 345, 446, 270] }, { t: 19.5, r: [661, 631, 723, 269] }],
      subs: [
        'Leakage checks every invoice line against the contract price valid on its date.',
        'It found $180,000: prices above contract, duplicates, over-billed quantities and payment terms.',
        'Claims go out as one letter per supplier, and only a booked credit note counts.',
        'So far, $105,000 is back.',
      ] });
  },
  render(t) { this.tour.render(t); },
});
