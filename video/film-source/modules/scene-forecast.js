kit.scene('forecast', {
  init(kit) {
    this.tour = W.tour(kit, { cls: 'forecast', img: 'forecast.webp', chapter: 'Lever 2 · Price forecast',
      beats: [{ t: 0, r: [292, 201, 1092, 350] }, { t: 5.3, r: [292, 567, 723, 333] }, { t: 11.1, r: [1031, 567, 353, 333] }],
      subs: [
        'The price forecast tracks six materials, from flue-cured leaf to acetate tow.',
        'Each chart shows the history, the median forecast and an 80% range.',
        'Right now, leaf reads “Lock price now”, and one click publishes the path to the budget.',
      ] });
  },
  render(t) { this.tour.render(t); },
});
