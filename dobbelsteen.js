'use strict';
// 3D-dobbelsteen met zijden 0, 0, 1, 1, 2, 2. De uitslag wordt niet vooraf bepaald:
// de zijde die na het rollen boven ligt, telt. x = rechts, y = omlaag, z = naar de kijker.
const Steen = (() => {
  const ZIJDEN = [ // overliggende zijden hebben dezelfde waarde
    { n: [0, 0, 1], w: 0, css: '' }, { n: [0, 0, -1], w: 0, css: 'rotateY(180deg)' },
    { n: [1, 0, 0], w: 1, css: 'rotateY(90deg)' }, { n: [-1, 0, 0], w: 1, css: 'rotateY(-90deg)' },
    { n: [0, 1, 0], w: 2, css: 'rotateX(-90deg)' }, { n: [0, -1, 0], w: 2, css: 'rotateX(90deg)' }
  ];
  const ZWAARTE = 2000, LICHT = [-.35, -.5, .79], KANTEL = 32 * Math.PI / 180;
  const wissel = a => (Math.random() * 2 - 1) * a;
  const klem = (x, a, b) => Math.max(a, Math.min(b, x));

  /* quaternionen [w, x, y, z] */
  const maal = ([a, b, c, d], [e, f, g, h]) => [
    a * e - b * f - c * g - d * h, a * f + b * e + c * h - d * g,
    a * g - b * h + c * e + d * f, a * h + b * g - c * f + d * e];
  const norm = q => { const l = Math.hypot(...q); return q.map(x => x / l); };
  const rond = (as, hoek) => {
    const l = Math.hypot(...as) || 1, s = Math.sin(hoek / 2) / l;
    return [Math.cos(hoek / 2), as[0] * s, as[1] * s, as[2] * s];
  };
  const matrix = ([w, x, y, z]) => [ // rijen
    [1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)],
    [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)],
    [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)]];
  const draai = (m, v) => m.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
  const willekeurig = () => norm([0, 0, 0, 0].map(() => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random())));

  /* ---------- natuurkunde, los van het scherm ---------- */
  const nieuw = r => ({ r, x: 0, y: 0, z: r, vx: 0, vy: 0, vz: 0, q: willekeurig(), w: [0, 0, 0], t: 0, val: null, klaar: false });
  // Hoogte van het middelpunt waarop de laagste hoek net de tafel raakt.
  const steun = s => { const m = matrix(s.q)[2]; return s.r * (Math.abs(m[0]) + Math.abs(m[1]) + Math.abs(m[2])); };
  const boven = s => { const m = matrix(s.q); return ZIJDEN.reduce((a, b) => draai(m, b.n)[2] > draai(m, a.n)[2] ? b : a); };

  function lanceer(s, vx, vy) {
    let v = Math.hypot(vx, vy);
    if (v < 350) { const h = Math.random() * Math.PI * 2; v = 700 + Math.random() * 500; vx = Math.cos(h) * v; vy = Math.sin(h) * v; }
    const f = Math.min(1, 2200 / v);
    s.vx = vx * f; s.vy = vy * f; s.vz = (560 + Math.random() * 180) * Math.sqrt(s.r / 48);
    s.w = [-s.vy / s.r * .5 + wissel(14), s.vx / s.r * .5 + wissel(14), wissel(8)];
    s.t = 0; s.val = null; s.klaar = false;
  }

  function stap(s, dt, bx, by, tik) {
    s.t += dt;
    if (s.val) { // laatste kanteling: met de dichtstbijzijnde zijde plat op tafel vallen
      const p = Math.min(1, (s.t - s.val.t0) / s.val.duur);
      s.q = maal(rond(s.val.as, s.val.hoek * p * p), s.val.van);
      s.vx *= Math.exp(-9 * dt); s.vy *= Math.exp(-9 * dt);
      s.x = klem(s.x + s.vx * dt, -bx, bx); s.y = klem(s.y + s.vy * dt, -by, by);
      s.z = steun(s);
      if (p === 1) { s.klaar = true; tik?.(.35); }
      return;
    }
    s.vz -= ZWAARTE * dt;
    s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt;
    const spin = Math.hypot(...s.w);
    if (spin) s.q = norm(maal(rond(s.w, spin * dt), s.q));

    if (Math.abs(s.x) > bx) { s.x = klem(s.x, -bx, bx); if (s.x * s.vx > 0) { tik?.(Math.abs(s.vx) / 1500); s.vx *= -.62; s.w[1] *= -.6; s.w[2] += wissel(8); } }
    if (Math.abs(s.y) > by) { s.y = klem(s.y, -by, by); if (s.y * s.vy > 0) { tik?.(Math.abs(s.vy) / 1500); s.vy *= -.62; s.w[0] *= -.6; s.w[2] += wissel(8); } }

    const h = steun(s);
    if (s.z < h) {
      s.z = h;
      if (s.vz < 0) {
        const klap = -s.vz;
        if (klap > 130) {
          tik?.(klap / 1100);
          s.vz = klap * .5; s.vx *= .8; s.vy *= .8;
          const rol = [-s.vy / s.r, s.vx / s.r, 0], ruis = klap / 160;
          s.w = s.w.map((w, i) => w * .55 + rol[i] * .45 + wissel(ruis));
        } else {
          s.vz = 0;
          const rem = Math.exp(-5 * dt);
          s.vx *= rem; s.vy *= rem; s.w = s.w.map(w => w * rem);
        }
      }
      if ((s.vz < 130 && Math.hypot(s.vx, s.vy) < 260) || s.t > 3) {
        const n = draai(matrix(s.q), boven(s).n), hoek = Math.acos(klem(n[2], -1, 1));
        s.val = { van: s.q, as: hoek > 1e-4 ? [n[1], -n[0], 0] : [1, 0, 0], hoek, t0: s.t, duur: .12 + hoek * .22 };
      }
    }
  }

  /* ---------- scherm ---------- */
  function maak(tafel, { waarde = null, opGooi, opWorp, opTik, rustig = false }) {
    const punten = { 0: '<i class="ring"></i>', 1: '<i></i>', 2: '<i></i><i></i>' };
    tafel.innerHTML = `<div class="vlakte"><div class="schaduw"></div><div class="kubus">${
      ZIJDEN.map(z => `<div class="kern" style="transform:${z.css} translateZ(calc(var(--maat) * .46))"></div>`).join('')}${
      ZIJDEN.map(z => `<div class="zijde w${z.w}" style="transform:${z.css} translateZ(calc(var(--maat) / 2))">${punten[z.w]}</div>`).join('')
    }</div></div>`;
    const kubus = tafel.querySelector('.kubus'), schaduw = tafel.querySelector('.schaduw');
    const vlakken = [...tafel.querySelectorAll('.zijde')], kernen = [...tafel.querySelectorAll('.kern')];
    const s = nieuw(48);
    function pas() { // grootte volgt de beschikbare hoogte
      const maat = klem(tafel.clientHeight * .4, 48, 96);
      tafel.style.setProperty('--maat', maat + 'px');
      s.z *= maat / 2 / s.r; s.r = maat / 2;
      const [bx, by] = grens(); s.x = klem(s.x, -bx, bx); s.y = klem(s.y, -by, by);
      if (stand === 'klaar' || rustig) toon();
    }
    let stand = 'zweef', vorig, rest = 0, greep = null, frame;

    const grens = () => [Math.max(0, tafel.clientWidth / 2 - s.r * 1.5), Math.max(0, tafel.clientHeight / 2 / Math.cos(KANTEL) - s.r * 1.35)];

    function toon() {
      const m = matrix(s.q);
      kubus.style.transform = `translate3d(${s.x}px,${s.y}px,${s.z}px) matrix3d(${[0, 1, 2].map(k => `${m[0][k]},${m[1][k]},${m[2][k]},0`).join()},0,0,0,1)`;
      const hoogte = Math.max(0, s.z - s.r);
      schaduw.style.transform = `translate3d(${s.x + hoogte * .25}px,${s.y + hoogte * .35}px,0) scale(${1 + hoogte / 260})`;
      schaduw.style.opacity = klem(.55 - hoogte / 500, .12, .55);
      ZIJDEN.forEach((z, i) => {
        const n = draai(m, z.n), l = Math.min(1, .7 + .36 * Math.max(0, n[0] * LICHT[0] + n[1] * LICHT[1] + n[2] * LICHT[2]));
        vlakken[i].style.backgroundColor = `rgb(${243 * l | 0},${251 * l | 0},${247 * l | 0})`;
        kernen[i].style.backgroundColor = `rgb(${215 * l | 0},${226 * l | 0},${221 * l | 0})`;
      });
    }

    function rust(w) { // plat neerleggen met een bepaalde waarde boven
      const naar = { 0: [1, 0, 0, 0], 1: rond([0, 1, 0], -Math.PI / 2), 2: rond([1, 0, 0], Math.PI / 2) }[w];
      s.q = maal(rond([0, 0, 1], -.5), naar); s.z = s.r; stand = 'klaar'; toon();
    }

    function lus(nu) {
      if (!tafel.isConnected || stand === 'klaar') return;
      const dt = Math.min(.05, (nu - (vorig ?? nu)) / 1000); vorig = nu;
      const [bx, by] = grens();
      if (stand === 'rol') {
        for (rest += dt; rest > 0 && !s.klaar; rest -= 1 / 240) stap(s, 1 / 240, bx, by, opTik);
        if (s.klaar) { stand = 'klaar'; toon(); opWorp?.(boven(s).w); return; }
      } else {
        const vast = stand === 'vast', k = 1 - Math.exp(-(vast ? 22 : 6) * dt);
        const doel = vast ? greep : { x: 0, y: 0 };
        const x = s.x, y = s.y;
        s.x += (klem(doel.x, -bx, bx) - s.x) * k; s.y += (klem(doel.y, -by, by) - s.y) * k;
        s.z += (s.r * (vast ? 2.3 : 1.9 + .18 * Math.sin(nu / 450)) - s.z) * k;
        const w = vast ? [-(s.y - y) / s.r * .9, (s.x - x) / s.r * .9, 0] : [.5 * dt, .8 * dt, .15 * dt];
        const hoek = Math.hypot(...w);
        if (hoek) s.q = norm(maal(rond(w, hoek), s.q));
      }
      toon();
      frame = requestAnimationFrame(lus);
    }

    function gooi(vx = 0, vy = 0) {
      if (stand === 'rol' || stand === 'klaar') return false;
      if (rustig) { const w = Math.floor(Math.random() * 3); s.x = s.y = 0; rust(w); opWorp?.(w); return true; }
      lanceer(s, vx, vy); rest = 0; stand = 'rol';
      tafel.classList.add('rolt'); opGooi?.();
      return true;
    }

    /* vastpakken en gooien */
    let spoor = [];
    const plek = e => { const b = tafel.getBoundingClientRect(); return { x: e.clientX - b.left - b.width / 2, y: (e.clientY - b.top - b.height / 2) / Math.cos(KANTEL), t: e.timeStamp }; };
    tafel.addEventListener('pointerdown', e => {
      if (stand !== 'zweef' || !e.isPrimary || e.button) return;
      tafel.setPointerCapture(e.pointerId);
      greep = plek(e); spoor = [greep]; stand = 'vast'; tafel.classList.add('vast'); opTik?.(.15);
    });
    tafel.addEventListener('pointermove', e => {
      if (stand !== 'vast' || !e.isPrimary) return;
      greep = plek(e); spoor.push(greep); if (spoor.length > 30) spoor.shift();
    });
    tafel.addEventListener('pointerup', e => {
      if (stand !== 'vast' || !e.isPrimary) return;
      tafel.classList.remove('vast');
      const eind = plek(e), begin = spoor.find(p => eind.t - p.t < 90) ?? eind, dt = Math.max(.016, (eind.t - begin.t) / 1000);
      gooi((eind.x - begin.x) / dt, (eind.y - begin.y) / dt);
    });
    tafel.addEventListener('pointercancel', () => { if (stand === 'vast') { stand = 'zweef'; tafel.classList.remove('vast'); } });

    pas();
    if (waarde !== null) rust(waarde);
    else if (rustig) { s.z = s.r * 1.6; toon(); }
    else frame = requestAnimationFrame(lus);
    return { gooi, pas, stop: () => cancelAnimationFrame(frame) };
  }

  return { maak, nieuw, lanceer, stap, boven };
})();
