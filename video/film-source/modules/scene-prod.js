kit.scene('prod', {
  init(kit) {
    this.tour = W.tour(kit, { cls: 'prod', img: 'productivity.webp', chapter: 'Lever 4 · Productivity',
      beats: [{ t: 0, r: [292, 223, 1092, 88] }, { t: 5.5, r: [846, 327, 538, 268] }, { t: 11, r: [846, 611, 538, 289] }],
      subs: [
        'Productivity counts time saved only from finished work.',
        'In this session, that’s 17 buyer hours from 38 finished items.',
        'Team size and rates are set here; the demo assumes six buyers at $85 an hour.',
      ] });
  },
  render(t) { this.tour.render(t); },
});
