kit.scene('intake', {
  init(kit) {
    this.tour = W.tour(kit, { cls: 'intake', img: 'intake.webp', chapter: 'Lever 4 · Intake',
      beats: [{ t: 0, r: [292, 201, 1092, 106] }, { t: 4.7, r: [292, 323, 446, 577] }, { t: 9.4, r: [754, 323, 630, 577] }, { t: 14.1, r: [292, 201, 1092, 106] }],
      subs: [
        'Intake lets anyone ask for a purchase in plain words,',
        'like “40 million acetate filters for Kraków, before June.”',
        'The policy, written in code, checks every rule.',
        'Within the limits, an order is raised with no buyer involved; everything else goes to buyer review.',
      ] });
  },
  render(t) { this.tour.render(t); },
});
