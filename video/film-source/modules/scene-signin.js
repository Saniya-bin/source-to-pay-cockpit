kit.scene('signin', {
  init(kit) {
    this.tour = W.tour(kit, { cls: 'signin', img: 'login.webp', chapter: 'Getting started · Sign in',
      beats: [{ t: 0, r: [0, 0, 1440, 900] }, { t: 3.5, r: [510, 259, 420, 383] }, { t: 8.5, r: [539, 427, 362, 45] }],
      subs: [
        'First, sign in. Each role has its own username.',
        'admin is for Admins, who see every page; owner is for Procurement Owners, who start on Spend.',
        'Ask the cockpit owner for the password. Usernames ignore capital letters.',
      ] });
  },
  render(t) { this.tour.render(t); },
});
