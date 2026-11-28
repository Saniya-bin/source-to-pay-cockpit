kit.score(function (S, T) {
  const B = 60 / 90;
  const BAR = 4 * B;
  // Bar lines land on the end card.
  const t0 = T.end - 106 * BAR;
  S.tempo(90, { t0: t0 });
  S.program('pad', 'pad', { rev: 0.6, gain: -4 });
  S.program('keys', 'ep', { rev: 0.35, gain: -6 });
  S.program('bass', 'bass', { gain: -6 });
  S.program('mallet', 'marimba', { rev: 0.3, gain: -9, pan: 0.15 });
  const prog = [
    { pad: ['D3', 'A3', 'C#4', 'F#4'], root: 'D2', mal: ['F#5', 'A4', 'D5'] },
    { pad: ['B2', 'F#3', 'A3', 'D4'], root: 'B1', mal: ['D5', 'F#4', 'B4'] },
    { pad: ['G2', 'D3', 'F#3', 'B3'], root: 'G1', mal: ['B4', 'D5', 'G4'] },
    { pad: ['A2', 'E3', 'A3', 'C#4'], root: 'A1', mal: ['C#5', 'E4', 'A4'] },
  ];
  const barOf = (t) => Math.floor((t - t0) / BAR);
  const helpBar = barOf(T.help), flowBar = barOf(T.flow), endBar = 106, lastBar = barOf(T.END) + 1;
  for (let b = 0; b < lastBar; b++) {
    const c = prog[b % 4], beat = b * 4;
    if (b >= endBar + 4) break;
    const quiet = b >= helpBar && b < flowBar;
    const v = b < 3 ? 26 + b * 5 : b >= endBar ? 58 : quiet ? 30 : b >= flowBar ? Math.min(54, 40 + (b - flowBar) * 2) : 38;
    S.chord('pad', c.pad, { beat: beat, beats: 4, vel: v });
    if (b >= 3 && b < endBar) {
      S.note('bass', c.root, { beat: beat, beats: 1.5, vel: quiet ? 30 : 46 });
      S.note('bass', c.root, { beat: beat + 2.5, beats: 1, vel: quiet ? 24 : 38 });
    }
    if (b >= 4 && b < helpBar) {
      S.pattern('mallet', 'x..x..x.', { from: beat, repeat: 1, pitch: c.mal, vel: 40 });
    }
    if (b >= flowBar && b < endBar) {
      S.pattern('mallet', 'x.xx.xx.', { from: beat, repeat: 1, pitch: c.mal, vel: Math.min(51, 44 + (b - flowBar)) });
      S.chord('keys', [c.pad[1], c.pad[2], c.pad[3]], { beat: beat + 2, beats: 2, vel: 34 });
    }
  }
  // A soft pulse under the page tours, out for the help scene, back and building through the recap.
  S.drums({ kick: 'x.......', shaker: 'oxoxoxox' }, { from: 16, repeat: helpBar - 4 });
  S.drums({ kick: 'x...x...', hat: 'oxoxoxox' }, { from: flowBar * 4, repeat: endBar - flowBar });
  // The end card lands on the downbeat, then the last chord rings.
  S.drum('crash', { beat: endBar * 4, vel: 70 });
  S.drum('kick', { beat: endBar * 4, vel: 90 });
  S.chord('keys', ['D4', 'F#4', 'A4', 'C#5'], { beat: endBar * 4, beats: 12, vel: 64 });
  S.note('bass', 'D2', { beat: endBar * 4, beats: 8, vel: 60 });
  S.fx('chime', T.end + 0.4, { vel: 60 });
  // A quiet whoosh on each page cut, a pop as each agent appears in the recap.
  ['signin', 'stake', 'spend', 'tail', 'forecast', 'cost', 'deal', 'leak', 'intake', 'prod', 'data', 'help', 'flow', 'teams'].forEach((id) => S.fx('whoosh', T[id], { dur: 0.45, vel: 26 }));
  [0.4, 1.0, 5.9, 6.5, 7.1, 11.4, 12.0, 12.6].forEach((d, i) => S.fx('pop', T.flow + d, { vel: 40, pitch: i % 2 ? 2 : 0 }));
  // In Teams: a soft pop as the card arrives, on the approval click, as the question is sent and as the answer lands.
  [11.7, 15.85, 18.7, 19.9].forEach((d) => S.fx('pop', T.teams + d, { vel: 30 }));
  S.master({ gain: -8, fadeOut: 3 });
});
