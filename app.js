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
inst.teams.forEach(t => { t.id ??= Math.random().toString(36).slice(2); });
let spel = haal('spel', null);
let gezien = new Set(haal('gezien', []));
if (spel) spel.volgorde ??= spel.teams.map((_, i) => i);
if (spel?.fase === 'speel') spel.weg = true;
// Na herladen meteen terug in het spel, tenzij je zelf naar het menu ging of het spel oud is.
let thuis = !spel || haal('menu', false) || Date.now() - (spel.tijd ?? 0) > 3 * 3600e3;

// Schudden om te gooien. iOS vraagt daar toestemming voor, dus daar staat het standaard uit.
const vraagBeweging = window.DeviceMotionEvent?.requestPermission?.bind(DeviceMotionEvent);
const kanSchudden = 'DeviceMotionEvent' in window && navigator.maxTouchPoints > 0;
inst.schud ??= !(vraagBeweging && 'standalone' in navigator);
const schudt = () => kanSchudden && inst.schud;
const rustig = matchMedia('(prefers-reduced-motion: reduce)');

const bewaarInst = () => bewaar('instellingen', inst);
const bewaarSpel = () => { spel.tijd = Date.now(); bewaar('spel', spel); };
const naarMenu = aan => { thuis = aan; bewaar('menu', aan); };

function nieuwTeam(i) { return { id: Math.random().toString(36).slice(2), naam: TEAMS[i][0], kleur: TEAMS[i][1] }; }

/* ---------- kaarten ---------- */
// Vijf woorden uit vijf verschillende categorieën, met hoogstens twee uit de categorieën vol namen
// en titels: zo blijven de kaarten ongeveer even moeilijk. Een woord komt pas terug als zijn categorie op is.
const NAMEN = ['mensen', 'film', 'muziek', 'sport', 'merken', 'kunst'];
const kies = lijst => lijst[Math.floor(Math.random() * lijst.length)];
function trekKaart() {
  const cats = CATEGORIEEN.filter(c => !inst.uit.includes(c.id)), gekozen = [];
  while (gekozen.length < 5) {
    const nieuw = cats.filter(c => !gekozen.includes(c));
    const licht = gekozen.filter(c => NAMEN.includes(c.id)).length < 2 ? nieuw : nieuw.filter(c => !NAMEN.includes(c.id));
    // Grote categorieën wegen zwaarder: zo heeft elk woord ongeveer evenveel kans.
    gekozen.push(kies((licht.length ? licht : nieuw.length ? nieuw : cats).flatMap(c => c.woorden.map(() => c))));
  }
  const kaart = [];
  for (const c of gekozen) {
    const vrij = () => c.woorden.filter(w => !gezien.has(w) && !kaart.includes(w));
    if (!vrij().length) c.woorden.forEach(w => { if (!kaart.includes(w)) gezien.delete(w); });
    const w = kies(vrij());
    kaart.push(w); gezien.add(w);
  }
  bewaar('gezien', [...gezien]);
  return kaart.map(w => ({ w, goed: false }));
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
document.addEventListener('visibilitychange', () => {
  houdWakker();
  if (document.hidden && !thuis && spel?.fase === 'speel') { spel.weg = true; bewaarSpel(); }
});
document.addEventListener('pointerup', wekAudio);
function bons(kracht) {
  const v = Math.min(1, kracht);
  toon(130 + Math.random() * 70, .07, 'triangle', .08 + v * .4);
  toon(700 + Math.random() * 500, .025, 'square', .02 + v * .07);
  if (v > .25) navigator.vibrate?.(Math.round(6 + v * 18));
}
addEventListener('devicemotion', e => {
  if (thuis || !schudt() || spel?.fase !== 'beurt' || spel.worp !== null || !dobbel) return;
  const a = e.acceleration;
  if (a?.x != null && Math.hypot(a.x, a.y, a.z) > 14) dobbel.gooi(a.x * 70, -a.y * 70);
});

/* ---------- slot tegen dubbel tikken ---------- */
// De grote knop staat op elk scherm op dezelfde plek. Na een schermwissel reageert hij daarom even niet,
// en wie blijft doortikken houdt hem nog even op slot, maar nooit langer dan anderhalve seconde extra.
let slotTot = 0, slotMax = 0;
const slot = ms => { slotTot = performance.now() + ms; slotMax = slotTot + 1500; };
function opSlot() {
  if (performance.now() >= slotTot) return false;
  slotTot = Math.min(slotMax, Math.max(slotTot, performance.now() + 350));
  return true;
}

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
  return `<div class="banen${spel.teams.length > 3 ? ' veel' : ''}">${spel.teams.map((t, i) => {
    const tekst = `<span>${esc(t.naam)}</span><b>${t.score}</b>`;
    return `<div class="baan" style="--kleur:${i === (spel.fase === 'einde' ? spel.winnaar : spel.beurt) ? '#f3fbf7' : t.kleur}"><div>${tekst}</div>
      <div class="vul" aria-hidden="true" data-deel="${deel(t.score)}" style="--deel:${deel(vorige?.[i] ?? t.score)}">${tekst}</div></div>`;
  }).join('')}</div>`;
}

let vorigScherm;
function teken(vorige) {
  const fase = thuis ? 'thuis' : spel.fase;
  if (vorigScherm && vorigScherm !== fase) slot(600);
  vorigScherm = fase;
  const team = !thuis && (fase === 'einde' ? spel.teams[spel.winnaar] : spel.teams[spel.beurt]);
  const vol = fase !== 'thuis';
  document.body.className = vol ? 'vol' : '';
  document.body.style.setProperty('--kleur', vol ? team.kleur : '');
  document.querySelector('meta[name=theme-color]').content = vol ? team.kleur : '#0d3b34';
  app.className = fase === 'speel' || fase === 'nakijken' ? 'speel' : fase;
  dobbel?.stop(); dobbel = null;
  app.innerHTML = { thuis: tekenThuis, beurt: tekenBeurt, speel: tekenKaart, nakijken: tekenKaart, einde: tekenEinde }[fase](team, vorige);
  if (vorige) requestAnimationFrame(() => requestAnimationFrame(() =>
    app.querySelectorAll('.vul').forEach(v => v.style.setProperty('--deel', v.dataset.deel))));
  if (fase === 'beurt' && spel.steen) dobbel = Steen.maak(document.getElementById('tafel'), {
    waarde: spel.worp, rustig: rustig.matches, opTik: bons, opWorp: naWorp,
    opGooi() { app.querySelectorAll('[data-doe=gooi], [data-doe=herstel]').forEach(k => { k.disabled = true; }); }
  });
  if (fase === 'speel') loop();
  if (fase === 'nakijken') zetSom();
  houdWakker();
}

function tekenThuis() {
  const aan = CATEGORIEEN.length - inst.uit.length;
  const klaar = spel?.fase === 'einde', lopend = bezig();
  const minuten = Math.round(inst.teams.length * inst.doel / 2.5 * 1.2 / 5) * 5;
  return `
  ${nieuweVersie ? '<button class="melding" data-doe="vernieuw"><span>Er is een nieuwe versie</span><b>Vernieuwen</b></button>' : ''}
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
    <div class="optie"><span>Spelen tot<small>Ongeveer ${minuten} minuten</small></span><span class="keuze">${[15, 30, 45].map(n =>
      `<button data-doe="doel" data-i="${n}" aria-pressed="${inst.doel === n}" aria-label="${n} punten">${n}</button>`).join('')}</span></div>
    <label class="optie"><span>Dobbelsteen<small>Trekt 0, 1 of 2 punten af</small></span><input type="checkbox" role="switch" data-zet="steen" ${inst.steen ? 'checked' : ''}></label>
    ${kanSchudden ? `<label class="optie"><span>Schudden om te gooien</span><input type="checkbox" role="switch" data-zet="schud" ${inst.schud ? 'checked' : ''}></label>` : ''}
    <label class="optie"><span>Geluid</span><input type="checkbox" role="switch" data-zet="geluid" ${inst.geluid ? 'checked' : ''}></label>
    <details ${tekenThuis.open ? 'open' : ''}><summary class="optie"><span>Categorieën</span><span>${aan === CATEGORIEEN.length ? 'Alle' : aan + ' van ' + CATEGORIEEN.length}</span></summary>
      <div class="chips">${CATEGORIEEN.map(c =>
        `<button data-doe="cat" data-i="${c.id}" aria-pressed="${!inst.uit.includes(c.id)}">${c.naam}</button>`).join('')}</div>
    </details>
  </section>
  <footer class="onder">
    ${lopend ? '<button class="knop" data-doe="verder">Verder met lopend spel</button>' : ''}
    <button class="knop ${lopend ? 'stil' : ''}" data-doe="start">Nieuw spel starten</button>
    ${lopend ? '<p class="status">Een teamnaam past zich meteen aan. De rest geldt voor een nieuw spel.</p>' : ''}
    ${klaar ? '<button class="link" data-doe="verder">Laatste uitslag bekijken</button>' : ''}
    <div class="rij"><button class="link" data-doe="regels">Spelregels</button>${alsApp.matches || navigator.standalone ? '' : '<button class="link" data-doe="installeer">App installeren</button>'}</div>
    <p class="status">${offlineKlaar ? 'Klaar voor gebruik zonder internet' : ''}</p>
  </footer>`;
}

const bezig = () => !!spel && spel.fase !== 'einde';
const opsomming = n => n.length > 1 ? n.slice(0, -1).join(', ') + ' en ' + n.at(-1) : n[0];

// Vertelt waarom het spel nog niet klaar is als iemand de eindstreep al haalde.
function stand(team) {
  const top = Math.max(...spel.teams.map(t => t.score));
  if (spel.extra && spel.beurt === spel.volgorde[0]) return `Gelijkspel! Extra ronde voor ${spel.volgorde.length > 2 ? spel.volgorde.length + ' teams' : opsomming(spel.volgorde.map(i => esc(spel.teams[i].naam)))}.`;
  if (top < spel.doel) return '';
  if (spel.volgorde[0] === spel.beurt) return '';
  // Voor de worp in punten, erna in woorden: dan telt de aftrek al mee.
  const aftrek = spel.worp ?? 0, gelijk = top - team.score + aftrek, wint = top - team.score + 1 + aftrek;
  const wat = n => spel.worp === null ? punten(n) : n === 1 ? '1 woord' : n + ' woorden';
  const doel = spel.beurt === spel.volgorde.at(-1) ? 'om te winnen' : 'om voorop te staan';
  return wint <= 5 ? `Laatste ronde. Nog ${wat(wint)} ${doel}.`
    : gelijk <= 5 ? `Laatste ronde. Nog ${wat(gelijk)} voor gelijkspel.`
    : `Laatste ronde. ${esc(spel.teams.find(t => t.score === top).naam)} staat op ${top}.`;
}

function tekenBeurt(team, vorige) {
  const extra = stand(team);
  return `
  <div class="kop"><span>Ronde ${spel.ronde}, tot ${spel.doel}</span>
    ${spel.vorig ? '<button class="link" data-doe="herstel" aria-label="Vorige beurt aanpassen">Vorige aanpassen</button>' : ''}
    <button class="link" data-doe="menu">Menu</button></div>
  ${banen(vorige)}
  <h2 style="--t:${team.naam.length + 16}">${esc(team.naam)} is aan de beurt</h2>
  ${extra ? `<p class="stand">${extra}</p>` : ''}
  <div class="tafel" id="tafel"></div>
  <div class="uitslag" id="uitslag">${tekenUitslag()}</div>`;
}

function tekenUitslag() {
  const w = spel.worp;
  if (w === null) return `<strong>${schudt() ? 'Veeg, tik of schud' : 'Veeg of tik'}</strong>
    <p>Wat je gooit, gaat van je score af.</p><button class="knop" data-doe="gooi">Gooi de dobbelsteen</button>`;
  return `<strong>${!spel.steen ? 'Vijf woorden' : w ? punten(w) + ' aftrek' : 'Geen aftrek!'}</strong>
    <p>Alleen wie uitlegt, kijkt op het scherm.</p><button class="knop" data-doe="speel">Start de tijd</button>`;
}

let dobbel = null;
function naWorp(w) {
  spel.worp = w; bewaarSpel();
  const vak = document.getElementById('uitslag');
  vak.innerHTML = tekenUitslag(); vak.classList.add('nieuw');
  app.querySelector('[data-doe=herstel]')?.removeAttribute('disabled');
  const band = app.querySelector('.stand');
  if (band && !spel.extra) band.innerHTML = stand(spel.teams[spel.beurt]);
  slot(600);
  document.getElementById('live').textContent = `Je gooit ${w}`;
  const klank = [[523, 659, 784], [440, 440], [330, 247]][w];
  klank.forEach((hz, i) => setTimeout(() => toon(hz, .22, 'triangle', .25), 60 + i * 110));
}

function tekenKaart() {
  return `${wijzer(true)}
  <ul class="woorden">${spel.kaart.map((k, i) => `<li><button data-doe="woord" data-i="${i}" aria-pressed="${k.goed}">
    <span>${esc(k.w)}</span><span class="vink"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l5 5 9-11"/></svg></span>
  </button></li>`).join('')}</ul>
  <p class="som" id="som">Tik aan wat geraden is</p>
  ${spel.fase === 'nakijken' && spel.weg ? '<button class="link opnieuw" data-doe="opnieuw">Ging het mis? Speel de beurt opnieuw</button>' : ''}
  ${spel.fase === 'speel' ? '<button class="knop stil" data-doe="stop">Stop de tijd</button>' : '<button class="knop" data-doe="volgende" id="volgende"></button>'}`;
}

function zetSom() {
  document.getElementById('getal').textContent = '0';
  document.getElementById('som').textContent = `${goed()} goed` + (spel.steen ? `, ${spel.worp} aftrek` : '') + '. Tik om te verbeteren.';
  document.getElementById('volgende').textContent = `${punten(beurtPunten())} noteren`;
}

function tekenEinde(team) {
  const tweede = Math.max(...spel.teams.filter(t => t !== team).map(t => t.score));
  const snippers = Array.from({ length: 36 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${i % 4 ? TEAMS[i % 6][1] : '#f3fbf7'};animation-delay:${(Math.random() * 1.6).toFixed(2)}s;animation-duration:${(2.4 + Math.random() * 1.8).toFixed(2)}s"></i>`).join('');
  return `<div class="snippers" aria-hidden="true">${snippers}</div>
  <section class="winnaar"><p>Gewonnen met ${punten(team.score)}, ${team.score - tweede} voorsprong</p>
    <h1 style="--n:${Math.max(6, ...team.naam.split(/\s+/).map(w => w.length))}">${esc(team.naam)}</h1></section>
  ${banen()}
  <footer class="onder"><button class="knop" data-doe="nogeens">Nog een keer</button>
    <div class="rij"><button class="link" data-doe="herstel">Laatste beurt aanpassen</button><button class="link" data-doe="menu">Naar het menu</button></div></footer>`;
}

function flits(tekst) {
  const f = document.createElement('div');
  f.className = 'flits'; f.textContent = tekst;
  app.append(f); setTimeout(() => f.remove(), 1000);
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
  if (zoemer) { flits('Tijd!'); slot(1000); }
  else if (goed() === 5) {
    flits('Alle vijf!'); slot(1000);
    [523, 659, 784, 1047].forEach((hz, i) => setTimeout(() => toon(hz, .25, 'triangle', .3), i * 90));
  }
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
  async installeer() {
    if (!installeer) return document.getElementById('installatie').showModal();
    const vraag = installeer; installeer = null; await vraag.prompt(); if (thuis) teken();
  },
  vernieuw() { location.reload(); },
  menu() { naarMenu(true); teken(); scrollTo(0, 0); },
  verder() { if (inst.schud) vraagBeweging?.().catch(() => {}); naarMenu(false); teken(); scrollTo(0, 0); },
  start() {
    if (!bezig()) return acties.begin();
    document.getElementById('stop-stand').textContent = spel.teams.map(t => `${t.naam} ${t.score}`).join(', ');
    const stop = document.querySelector('#stoppen [value=nieuw]');
    stop.disabled = true; setTimeout(() => { stop.disabled = false; }, 900);
    document.getElementById('stoppen').showModal();
  },
  // De winnaar begon misschien wel: bij een revanche begint het volgende team.
  nogeens() { acties.begin(spel.teams.length === inst.teams.length ? ((spel.eerste ?? 0) + 1) % spel.teams.length : 0); },
  begin(eerste = 0) {
    if (inst.schud) vraagBeweging?.().catch(() => {});
    navigator.storage?.persist?.().catch(() => {});
    spel = {
      doel: inst.doel, steen: inst.steen, fase: 'beurt', eerste, beurt: eerste, ronde: 1,
      volgorde: inst.teams.map((_, i) => (eerste + i) % inst.teams.length), worp: inst.steen ? null : 0, kaart: null, eind: 0,
      teams: inst.teams.map((t, i) => ({ id: t.id, naam: t.naam.trim() || 'Team ' + (i + 1), kleur: t.kleur, score: 0 }))
    };
    naarMenu(false); bewaarSpel(); teken(); scrollTo(0, 0);
  },
  gooi() { dobbel?.gooi(); },
  speel() {
    spel.kaart = trekKaart(); spel.fase = 'speel'; spel.weg = false; spel.eind = Date.now() + SECONDEN * 1000;
    laatste = null; document.getElementById('live').textContent = '';
    bewaarSpel(); toon(660, .15); teken(); scrollTo(0, 0);
  },
  woord(i, knop) {
    const k = spel.kaart[i];
    k.goed = !k.goed; knop.setAttribute('aria-pressed', k.goed); bewaarSpel();
    if (k.goed && goed() < 5) toon(1050, .12);
    if (spel.fase === 'nakijken') zetSom();
    else if (goed() === 5) tijdOm(false);
  },
  stop() { // de eerste seconden niet: 'Start de tijd' stond op dezelfde plek
    const over = spel.eind - Date.now();
    if (over > (SECONDEN - 3) * 1000) return;
    if (over > 20000) spel.weg = true; // vroeg gestopt: misschien per ongeluk
    tijdOm(false);
  },
  volgende() {
    const vorige = spel.teams.map(t => t.score), p = beurtPunten();
    const { beurt, ronde, worp, kaart, volgorde, extra } = spel;
    spel.vorig = { beurt, ronde, worp, kaart, volgorde, extra, p };
    spel.teams[beurt].score += p;
    spel.worp = spel.steen ? null : 0; spel.kaart = null; spel.fase = 'beurt';
    const plek = volgorde.indexOf(beurt) + 1;
    if (plek < volgorde.length) spel.beurt = volgorde[plek];
    else { // ronde uit: winnaar, extra ronde voor wie gelijk staat, of gewoon verder
      const top = Math.max(...spel.teams.map(t => t.score)), koplopers = volgorde.filter(i => spel.teams[i].score === top);
      if (top >= spel.doel && koplopers.length === 1) {
        spel.fase = 'einde'; spel.winnaar = spel.beurt = koplopers[0];
        [523, 659, 784, 1047].forEach((hz, i) => setTimeout(() => toon(hz, .35, 'triangle', .3), i * 140));
      } else {
        spel.ronde++;
        if (top >= spel.doel) { spel.volgorde = koplopers; spel.extra = true; }
        spel.beurt = spel.volgorde[0];
      }
    }
    if (spel.gegooid?.beurt === spel.beurt && spel.fase === 'beurt') spel.worp = spel.gegooid.worp;
    spel.gegooid = null;
    bewaarSpel(); teken(spel.fase === 'beurt' ? vorige : undefined); scrollTo(0, 0);
    if (spel.fase === 'einde') slot(1500);
  },
  herstel() {
    const { p, ...toen } = spel.vorig;
    // Had het volgende team al gegooid? Dan houdt het die worp.
    if (spel.fase === 'beurt' && spel.worp !== null) spel.gegooid = { beurt: spel.beurt, worp: spel.worp };
    Object.assign(spel, toen, { fase: 'nakijken', weg: false, vorig: null });
    spel.teams[spel.beurt].score -= p;
    bewaarSpel(); teken(); scrollTo(0, 0);
  },
  opnieuw() { spel.fase = 'beurt'; spel.kaart = null; spel.weg = false; bewaarSpel(); teken(); }
};

app.addEventListener('click', e => {
  const knop = e.target.closest('[data-doe]');
  if (!knop) return;
  wekAudio();
  // Woorden aantikken mag tijdens de beurt altijd; al het andere wacht op het slot.
  if (!(knop.dataset.doe === 'woord' && spel.fase === 'speel') && opSlot()) return;
  acties[knop.dataset.doe](knop.dataset.i, knop);
});
app.addEventListener('input', e => {
  const { naam, zet } = e.target.dataset;
  if (naam !== undefined) {
    const t = inst.teams[naam], loopt = bezig() && spel.teams.find(x => x.id === t.id);
    t.naam = e.target.value;
    if (loopt && t.naam.trim()) { loopt.naam = t.naam.trim(); bewaarSpel(); }
  }
  if (zet) inst[zet] = e.target.checked;
  if (zet === 'schud' && inst.schud) vraagBeweging?.().catch(() => 'denied').then(antwoord => {
    if (antwoord !== 'granted') { inst.schud = false; bewaarInst(); if (thuis) teken(); }
  });
  bewaarInst();
});
app.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset.naam) e.target.blur(); });
document.getElementById('stoppen').addEventListener('close', e => {
  if (e.target.returnValue === 'nieuw') acties.begin();
  else if (thuis) teken();
  e.target.returnValue = '';
});
let maatKlok;
addEventListener('resize', () => { clearTimeout(maatKlok); maatKlok = setTimeout(() => dobbel?.pas(), 100); });
app.addEventListener('toggle', e => { if (e.target.matches('details')) tekenThuis.open = e.target.open; }, true);

/* ---------- PWA ---------- */
var installeer = null, offlineKlaar = false, nieuweVersie = false;
var alsApp = matchMedia('(display-mode: standalone)');
// Startscherm bijwerken, maar nooit terwijl iemand een naam typt.
function ververs() { if (thuis && document.activeElement?.tagName !== 'INPUT') teken(); }
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installeer = e; });
addEventListener('appinstalled', () => { installeer = null; ververs(); });
alsApp.addEventListener('change', ververs);
if ('serviceWorker' in navigator) {
  const sw = navigator.serviceWorker, hadAl = !!sw.controller;
  const meld = () => { nieuweVersie = true; ververs(); };
  sw.addEventListener('message', e => { if (e.data === 'nieuwe-versie') meld(); });
  sw.addEventListener('controllerchange', () => { if (hadAl) meld(); });
  sw.register('sw.js').catch(() => {});
  sw.ready.then(() => { offlineKlaar = true; ververs(); });
}

// Snelkoppelingen op het app-icoon
const keuze = new URLSearchParams(location.search);
if (keuze.size) history.replaceState(null, '', location.pathname);
if (keuze.has('nieuw')) { if (bezig()) naarMenu(true); teken(); acties.start(); }
else if (keuze.has('verder') && bezig()) acties.verder();
else teken();
