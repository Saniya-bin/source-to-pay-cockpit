kit.scene('data', {
  init(kit) {
    this.tour = W.tour(kit, { cls: 'data', img: 'data.webp', chapter: 'Setup · Your data',
      beats: [{ t: 0, r: [292, 223, 1092, 435] }, { t: 5.6, r: [292, 223, 538, 435] }, { t: 11.2, r: [0, 0, 1440, 900] }],
      subs: [
        'On Your data, admins upload spend lines, invoices or commodity indices from CSV or Excel.',
        'Column names match loosely.',
        'Restore demo brings the sample back, and Reset workspace clears everything.',
      ] });
  },
  render(t) { this.tour.render(t); },
});
