// Runs before the game itself has arrived: shows the picture of the rider at once, where they will stand on the main menu.
// Which one, and where, is noted down by src/game/early.ts; the first time it is Jade on a snowboard.
(() => {
  let note = {};
  try {
    note = JSON.parse(localStorage.getItem('winterwild-early')) || {};
  } catch {
    /* nothing noted, or not allowed to look */
  }
  const W = innerWidth,
    H = innerHeight,
    good = (v, like, or) => (typeof v === 'string' && like.test(v) ? v : or),
    figure = good(note.figure, /^(jade|miles)-(board|skis)$/, 'jade-board'),
    at = Array.isArray(note.at) && note.at.length === 5 && note.at.every(Number.isFinite) ? note.at : [];
  /**
   * Where the menu will leave room for the rider: the middle of the picture, and its size. The same sums as in
   * src/rider/preview.ts, with the sizes of the menu from the page's styles.
   */
  const guess = () => {
    const touch = matchMedia('(pointer: coarse)').matches,
      SIZE = 2.45; // of the picture, for every metre
    if (H > W) {
      const top = W < 340 ? 46 : 53,
        menu = H <= 700 ? 277 : H <= 760 ? 375 : !touch ? 622 : W > 600 ? 542 : 497,
        gap = Math.max(60, H - menu - top);
      return [W / 2, top + gap / 2, Math.min(gap / 2.3, W / 1.45) * SIZE];
    }
    const edge = W * 0.0375 + (H <= 520 ? Math.min(400, W * 0.47) : Math.min(596, W / 2)),
      metre = Math.min(H / 3.252, ((W - edge) * 0.96) / 1.45),
      half = metre * 0.725;
    return [Math.min(Math.max(W * 0.68, edge + half), W - half), H * 0.46 - metre * 0.234, metre * SIZE];
  };
  const [x, y, size] = at[0] === W && at[1] === H ? at.slice(2) : guess(),
    img = new Image();
  img.id = 'early';
  img.alt = '';
  img.crossOrigin = 'anonymous'; // asked for just as the game does, so that it need not fetch it again
  Object.assign(img.style, {
    left: x - size / 2 + 'px',
    top: y - size / 2 + 'px',
    width: size + 'px',
    height: size + 'px',
  });
  img.src = `art/figures/${figure}.webp`;
  document.body.append(img);
})();
