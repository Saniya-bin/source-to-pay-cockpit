kit.scene('help', {
  init(kit) {
    this.tour = W.tour(kit, { cls: 'help', img: 'guide.webp', chapter: 'Help · On every page',
      beats: [{ t: 0, r: [0, 0, 1440, 900] }, { t: 6, r: [1150, 780, 290, 120] }],
      subs: [
        'Help is always one click away. Read me opens the full guide,',
        'and Ask Me Your Problem answers procurement and how-to questions using the workspace’s own figures.',
      ] });
  },
  render(t) { this.tour.render(t); },
});
