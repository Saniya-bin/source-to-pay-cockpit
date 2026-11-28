kit.scene('spend', {
  init(kit) {
    this.tour = W.tour(kit, { cls: 'spend', img: 'spend.webp', chapter: 'Foundation · Spend',
      beats: [{ t: 0, r: [292, 201, 1092, 88] }, { t: 6, r: [292, 305, 723, 406] }, { t: 12, r: [1031, 305, 353, 406] }, { t: 18, r: [292, 727, 1092, 173] }],
      subs: [
        'Everything starts with clean spend.',
        'Here, 21 lines worth $4.3 million are classified and accepted.',
        'The AI suggests a category for each line, and anything under 80% confidence gets a buyer’s review.',
        'Duplicate supplier names, like “Northboard Pkg.”, are merged, so every report uses one clean name.',
      ] });
  },
  render(t) { this.tour.render(t); },
});
