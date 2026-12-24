'use strict';

const SECONDEN = 30;
const TEAMS = [
  ['Tomaat', '#ff6b4a'], ['Oceaan', '#5ab8ff'], ['Citroen', '#ffc62b'],
  ['Munt', '#4fdc9c'], ['Flamingo', '#ff93c4'], ['Lavendel', '#b9a2ff']
];

/* ---------- opslag ---------- */
const bewaar = (sleutel, waarde) => { try { localStorage.setItem('hm-' + sleutel, JSON.stringify(waarde)); } catch {} };
const haal = (sleutel, anders) => { try { return JSON.parse(localStorage.getItem('hm-' + sleutel)) ?? anders; } catch { return anders; } };

let inst = { doel: 30, steen: true, geluid: true, uit: [], teams: [0, 1].map(nieuwTeam), ...haal('instellingen', {}) };
let spel = haal('spel', null);
let gezien = new Set(haal('gezien', []));
let thuis = !spel || spel.fase !== 'speel';   // na herladen midden in een beurt meteen verder

const bewaarInst = () => bewaar('instellingen', inst);
const bewaarSpel = () => bewaar('spel', spel);

function nieuwTeam(i) { return { naam: TEAMS[i][0], kleur: TEAMS[i][1] }; }

/* ---------- kaarten ---------- */
// Vijf woorden, liefst uit vijf verschillende categorieën. Een woord komt pas terug als alles op is.
function trekKaart() {
  const cats = CATEGORIEEN.filter(c => !inst.uit.includes(c.id));
  let pot = cats.flatMap(c => c.woorden.map(w => ({ w, c: c.id })));
  const vers = pot.filter(x => !gezien.has(x.w));
  if (vers.length >= 5) pot = vers;
  else pot.forEach(x => gezien.delete(x.w));

  const kaart = [];
  while (kaart.length < 5) {
    const over = pot.filter(x => !kaart.includes(x));
    const anders = over.filter(x => !kaart.some(k => k.c === x.c));
    const uit = anders.length ? anders : over;
    kaart.push(uit[Math.floor(Math.random() * uit.length)]);
  }
  kaart.forEach(x => gezien.add(x.w));
  bewaar('gezien', [...gezien]);
  return kaart.map(x => ({ w: x.w, goed: false }));
}

/* ---------- geluid, trillen, scherm wakker houden ---------- */
let audio;
function wekAudio() {
  if (!inst.geluid) return;
  try { audio ??= new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch {}
}
function toon(hz, duur, soort = 'sine', volume = .25) {
  if (!audio || !inst.geluid) return;
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
  o.type = soort; o.frequency.value = hz;
  g.gain.setValueAtTime(volume, t);
  g.gain.exponentialRampToValueAtTime(.001, t + duur);
  o.connect(g).connect(audio.destination);
  o.start(t); o.stop(t + duur);
}
let wakker;
async function houdWakker() {
  if (thuis || document.visibilityState !== 'visible' || (wakker && !wakker.released)) return;
  try { wakker = await navigator.wakeLock.request('screen'); } catch {}
}
document.addEventListener('visibilitychange', houdWakker);

/* ---------- tekenen ---------- */
const app = document.getElementById('app');
const esc = s => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const punten = n => n === 1 ? '1 punt' : n + ' punten';
const goed = () => spel.kaart.filter(k => k.goed).length;
const beurtPunten = () => Math.max(0, goed() - spel.worp);

function wijzer(metGetal) {
  let streepjes = '';
  for (let i = 0; i <= 30; i++) {
    const h = Math.PI * i / 30, r = i % 5 ? 92 : 87;
    const p = q => `${(100 - q * Math.cos(h)).toFixed(1)} ${(100 - q * Math.sin(h)).toFixed(1)}`;
    streepjes += `M${p(r)}L${p(98)}`;
  }
  return `<svg class="klok" viewBox="0 0 200 102" aria-hidden="true">
    <path d="${streepjes}" stroke="currentColor" stroke-width="2.5" fill="none"/>
    <path id="taart" d="M59 100A41 41 0 0 1 141 100" pathLength="100" stroke="currentColor" stroke-width="78"
      fill="none" stroke-dasharray="${metGetal ? '0 200' : '72 200'}"/>
    ${metGetal ? '<circle cx="100" cy="100" r="42" fill="var(--kleur)"/><text id="getal" x="100" y="99">30</text>' : ''}
  </svg>`;
}

function banen(vorige) {
  const deel = s => Math.min(100, s / spel.doel * 100) + '%';
  return `<div class="banen">${spel.teams.map((t, i) => {
    const tekst = `<span>${esc(t.naam)}</span><b>${t.score}</b>`;
    return `<div class="baan" style="--kleur:${spel.fase === 'einde' && i === spel.winnaar ? '#f3fbf7' : t.kleur}"><div>${tekst}</div>
      <div class="vul" aria-hidden="true" data-deel="${deel(t.score)}" style="--deel:${deel(vorige?.[i] ?? t.score)}">${tekst}</div></div>`;
  }).join('')}</div>`;
}

function teken(vorige) {
  const fase = thuis ? 'thuis' : spel.fase;
  const team = !thuis && (fase === 'einde' ? spel.teams[spel.winnaar] : spel.teams[spel.beurt]);
  const vol = fase === 'speel' || fase === 'nakijken' || fase === 'einde';
  document.body.className = vol ? 'vol' : '';
  document.body.style.setProperty('--kleur', vol ? team.kleur : '');
  document.querySelector('meta[name=theme-color]').content = vol ? team.kleur : '#0d3b34';
  app.className = fase === 'speel' || fase === 'nakijken' ? 'speel' : '';
  app.innerHTML = { thuis: tekenThuis, beurt: tekenBeurt, speel: tekenKaart, nakijken: tekenKaart, einde: tekenEinde }[fase](team, vorige);
  if (vorige) requestAnimationFrame(() => requestAnimationFrame(() =>
    app.querySelectorAll('.vul').forEach(v => v.style.setProperty('--deel', v.dataset.deel))));
  if (fase === 'speel') loop();
  if (fase === 'nakijken') zetSom();
  houdWakker();
}

function tekenThuis() {
  const aan = CATEGORIEEN.length - inst.uit.length;
  const bezig = spel && spel.fase !== 'einde';
  return `
  <header class="titel"><h1>Halve<br>Minuut</h1>${wijzer(false)}</header>
  <section>
    <ul class="banden">${inst.teams.map((t, i) => `
      <li class="band" style="--kleur:${t.kleur}">
        <input data-naam="${i}" value="${esc(t.naam)}" maxlength="16" aria-label="Naam van team ${i + 1}" autocomplete="off" enterkeyhint="done">
        ${inst.teams.length > 2 ? `<button data-doe="teamweg" data-i="${i}" aria-label="Verwijder ${esc(t.naam)}">×</button>` : ''}
      </li>`).join('')}</ul>
    ${inst.teams.length < TEAMS.length ? '<button class="link" data-doe="teambij">Team toevoegen</button>' : ''}
  </section>
  <section class="opties">
    <div class="optie"><span>Spelen tot</span><span class="keuze">${[15, 30, 45].map(n =>
      `<button data-doe="doel" data-i="${n}" aria-pressed="${inst.doel === n}" aria-label="${n} punten">${n}</button>`).join('')}</span></div>
    <label class="optie"><span>Dobbelsteen<small>Trekt 0, 1 of 2 punten af</small></span><input type="checkbox" role="switch" data-zet="steen" ${inst.steen ? 'checked' : ''}></label>
    <label class="optie"><span>Geluid</span><input type="checkbox" role="switch" data-zet="geluid" ${inst.geluid ? 'checked' : ''}></label>
    <details ${tekenThuis.open ? 'open' : ''}><summary class="optie"><span>Categorieën</span><span>${aan === CATEGORIEEN.length ? 'Alle' : aan + ' van ' + CATEGORIEEN.length}</span></summary>
      <div class="chips">${CATEGORIEEN.map(c =>
        `<button data-doe="cat" data-i="${c.id}" aria-pressed="${!inst.uit.includes(c.id)}">${c.naam}</button>`).join('')}</div>
    </details>
  </section>
  <footer class="onder">
    ${bezig ? '<button class="knop" data-doe="verder">Verder met vorig spel</button>' : ''}
    <button class="knop ${bezig ? 'stil' : ''}" data-doe="start">Nieuw spel starten</button>
    <div class="rij"><button class="link" data-doe="regels">Spelregels</button>${installeer ? '<button class="link" data-doe="installeer">App installeren</button>' : ''}</div>
  </footer>`;
}

function tekenBeurt(team, vorige) {
  const w = spel.worp;
  const uitleg = !spel.steen ? 'Vijf woorden, dertig seconden. Elk goed woord is een punt.'
    : w === null ? 'Gooi eerst de dobbelsteen. Wat je gooit, gaat van je score af.'
    : w === 0 ? 'Geen aftrek. Elk goed woord telt.' : `${punten(w)} aftrek deze beurt.`;
  return `
  <div class="kop"><span>Ronde ${spel.ronde}, tot ${spel.doel} punten</span><button class="link" data-doe="menu">Menu</button></div>
  ${banen(vorige)}
  <section class="beurt" style="--kleur:${team.kleur}">
    <h2>${esc(team.naam)} is aan de beurt</h2>
    <div class="worp">${spel.steen ? `<div class="steen" id="steen">${w ?? '?'}</div>` : ''}<p id="uitleg">${uitleg}</p></div>
    ${w === null ? '<button class="knop" data-doe="gooi">Gooi de dobbelsteen</button>'
      : '<p>Alleen wie uitlegt, kijkt op het scherm.</p><button class="knop" data-doe="speel">Start de tijd</button>'}
  </section>`;
}

function tekenKaart() {
  return `${wijzer(true)}
  <ul class="woorden">${spel.kaart.map((k, i) => `<li><button data-doe="woord" data-i="${i}" aria-pressed="${k.goed}">
    <span>${esc(k.w)}</span><span class="vink"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l5 5 9-11"/></svg></span>
  </button></li>`).join('')}</ul>
  <p class="som" id="som">Tik aan wat geraden is</p>
  ${spel.fase === 'speel' ? '<button class="knop stil" data-doe="stop">Stop de tijd</button>' : '<button class="knop" data-doe="volgende" id="volgende"></button>'}`;
}

function zetSom() {
  document.getElementById('getal').textContent = '0';
  document.getElementById('som').textContent = `${goed()} goed` + (spel.steen ? `, ${spel.worp} aftrek` : '') + '. Klopt er iets niet? Tik het aan.';
  document.getElementById('volgende').textContent = `${punten(beurtPunten())} noteren`;
}

function tekenEinde(team) {
  return `<section class="winnaar"><p>Gewonnen met ${punten(team.score)}</p><h1>${esc(team.naam)}</h1></section>
  ${banen()}
  <footer class="onder"><button class="knop" data-doe="start">Nog een keer</button><button class="knop stil" data-doe="menu">Naar het menu</button></footer>`;
}

/* ---------- klok ---------- */
let frame, laatste;
function loop() {
  cancelAnimationFrame(frame);
  if (thuis || spel?.fase !== 'speel') return;
  const over = Math.min(SECONDEN, (spel.eind - Date.now()) / 1000);
  if (over <= 0) return tijdOm(true);
  const s = Math.ceil(over);
  document.getElementById('taart').setAttribute('stroke-dasharray', `${over / SECONDEN * 100} 200`);
  if (s !== laatste) {
    laatste = s;
    document.getElementById('getal').textContent = s;
    if (s <= 5) toon(880, .09, 'square', .12);
  }
  frame = requestAnimationFrame(loop);
}
function tijdOm(zoemer) {
  cancelAnimationFrame(frame);
  spel.fase = 'nakijken';
  bewaarSpel();
  if (zoemer) {
    toon(150, .9, 'sawtooth', .35);
    navigator.vibrate?.([300, 100, 300]);
    document.getElementById('live').textContent = 'Tijd is om';
  }
  teken();
}

/* ---------- acties ---------- */
const acties = {
  teambij() {
    const vrij = TEAMS.findIndex(([, kleur]) => !inst.teams.some(t => t.kleur === kleur));
    inst.teams.push(nieuwTeam(vrij)); bewaarInst(); teken();
  },
  teamweg(i) { inst.teams.splice(i, 1); bewaarInst(); teken(); },
  doel(n) { inst.doel = +n; bewaarInst(); teken(); },
  cat(id) {
    if (inst.uit.includes(id)) inst.uit = inst.uit.filter(x => x !== id);
    else if (inst.uit.length < CATEGORIEEN.length - 1) inst.uit.push(id);
    bewaarInst(); teken();
  },
  regels() { document.getElementById('regels').showModal(); },
  async installeer() { const vraag = installeer; installeer = null; await vraag.prompt(); teken(); },
  menu() { thuis = true; teken(); scrollTo(0, 0); },
  verder() { thuis = false; teken(); scrollTo(0, 0); },
  start() {
    spel = {
      doel: inst.doel, steen: inst.steen, fase: 'beurt', beurt: 0, ronde: 1, worp: inst.steen ? null : 0, kaart: null, eind: 0,
      teams: inst.teams.map((t, i) => ({ naam: t.naam.trim() || 'Team ' + (i + 1), kleur: t.kleur, score: 0 }))
    };
    thuis = false; bewaarSpel(); teken(); scrollTo(0, 0);
  },
  gooi(_, knop) {
    knop.disabled = true;
    const worp = Math.floor(Math.random() * 3), steen = document.getElementById('steen');
    steen.classList.add('rolt');
    let n = 0;
    const t = setInterval(() => { steen.textContent = n++ % 3; toon(300 + n * 30, .04, 'triangle', .2); }, 90);
    setTimeout(() => {
      clearInterval(t);
      spel.worp = worp; bewaarSpel(); if (!thuis) teken();
    }, 700);
  },
  speel() {
    spel.kaart = trekKaart(); spel.fase = 'speel'; spel.eind = Date.now() + SECONDEN * 1000;
    laatste = null; document.getElementById('live').textContent = '';
    bewaarSpel(); toon(660, .15); teken(); scrollTo(0, 0);
  },
  woord(i, knop) {
    const k = spel.kaart[i];
    k.goed = !k.goed; knop.setAttribute('aria-pressed', k.goed); bewaarSpel();
    if (k.goed) toon(1050, .12);
    if (spel.fase === 'nakijken') zetSom();
    else if (goed() === 5) tijdOm(false);
  },
  stop() { tijdOm(false); },
  volgende() {
    const vorige = spel.teams.map(t => t.score);
    spel.teams[spel.beurt].score += beurtPunten();
    spel.beurt = (spel.beurt + 1) % spel.teams.length;
    spel.worp = spel.steen ? null : 0; spel.kaart = null; spel.fase = 'beurt';
    if (spel.beurt === 0) {
      const scores = spel.teams.map(t => t.score), top = Math.max(...scores);
      if (top >= spel.doel && scores.filter(s => s === top).length === 1) {
        spel.fase = 'einde'; spel.winnaar = scores.indexOf(top);
        [523, 659, 784, 1047].forEach((hz, i) => setTimeout(() => toon(hz, .35, 'triangle', .3), i * 140));
      } else spel.ronde++;
    }
    bewaarSpel(); teken(spel.fase === 'beurt' ? vorige : undefined); scrollTo(0, 0);
  }
};

app.addEventListener('click', e => {
  const knop = e.target.closest('[data-doe]');
  if (!knop) return;
  wekAudio();
  acties[knop.dataset.doe](knop.dataset.i, knop);
});
app.addEventListener('input', e => {
  const { naam, zet } = e.target.dataset;
  if (naam !== undefined) inst.teams[naam].naam = e.target.value;
  if (zet) inst[zet] = e.target.checked;
  bewaarInst();
});
app.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset.naam) e.target.blur(); });
app.addEventListener('toggle', e => { if (e.target.matches('details')) tekenThuis.open = e.target.open; }, true);

/* ---------- PWA ---------- */
let installeer = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installeer = e; if (thuis && document.activeElement?.tagName !== 'INPUT') teken(); });
addEventListener('appinstalled', () => { installeer = null; if (thuis) teken(); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

teken();
